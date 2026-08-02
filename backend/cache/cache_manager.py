import time
from cache.node import Node
import threading


class CacheManager:

    def __init__(self, capacity):

        self.capacity = capacity
        self.cache = {}
        self.lock = threading.Lock()

        self.hits = 0
        self.misses = 0
        self.evictions = 0

        self.head = Node(None, None)
        self.tail = Node(None, None)

        self.head.next = self.tail
        self.tail.prev = self.head

    # -------------------------
    # Linked List Operations
    # -------------------------

    def _add_node(self, node):

        last = self.tail.prev

        last.next = node
        node.prev = last

        node.next = self.tail
        self.tail.prev = node

    def _remove_node(self, node):

        prev_node = node.prev
        next_node = node.next

        prev_node.next = next_node
        next_node.prev = prev_node

    def _move_node(self, node):

        self._remove_node(node)
        self._add_node(node)

    def _delete_node(self, node):

        self._remove_node(node)

        del self.cache[node.key]

    # -------------------------
    # TTL
    # -------------------------

    def _is_expired(self, node):

        if node.expire_at is None:
            return False

        return time.time() >= node.expire_at

    def _remaining_ttl(self, node):

        if node.expire_at is None:
            return None

        remaining = int(node.expire_at - time.time())

        return max(0, remaining)

    def cleanup_worker(self):
        while True:
            with self.lock:
                self._cleanup_expired()
            time.sleep(1)

    # -------------------------
    # Cache Operations
    # -------------------------

    def put(self, key, value, ttl=None):

        with self.lock:
            self._cleanup_expired()

            node = self.cache.get(key)

            if node is not None:

                if self._is_expired(node):

                    self._delete_node(node)

                else:

                    node.value = value
                    node.update_ttl(ttl)

                    self._move_node(node)

                    return

            if len(self.cache) >= self.capacity:

                lru = self.head.next

                self._delete_node(lru)

                self.evictions += 1

            new_node = Node(key, value, ttl)

            self.cache[key] = new_node

            self._add_node(new_node)


    def get(self, key):

        with self.lock:
            node = self.cache.get(key)
            
            if node is None:
            
                self.misses += 1
            
                return None
            
            if self._is_expired(node):
            
                self._delete_node(node)
            
                self.misses += 1
            
                return None
            
            self.hits += 1
            
            self._move_node(node)
            
            return node.value

    def delete(self, key):
        with self.lock:

            node = self.cache.get(key)

            if node is None:
                return False

            self._delete_node(node)

            return True

    def exists(self, key):

        with self.lock:

            node = self.cache.get(key)

            if node is None:
                return False

            if self._is_expired(node):

                self._delete_node(node)

                return False

            return True

    def get_all(self):
        with self.lock:

            self._cleanup_expired()
            result = {}

            for key,node in self.cache.items():
                result[key] = node.value

            return result


    # -------------------------
    # Statistics
    # -------------------------

    def get_stats(self):

        with self.lock:
            total = self.hits + self.misses

            if total == 0:
                hit_ratio = 0
            else:
                hit_ratio = round((self.hits / total) * 100, 2)

            return {

                "hits": self.hits,

                "misses": self.misses,

                "evictions": self.evictions,

                "size": len(self.cache),

                "capacity": self.capacity,

                "hit_ratio": hit_ratio

            }

    # -------------------------
    # Visualization
    # -------------------------

    def get_cache_state(self):

        with self.lock:


            self._cleanup_expired()

            order = []

            current = self.head.next

            while current != self.tail:

                order.append({

                    "key": current.key,

                    "value": current.value,

                    "ttl_remaining": self._remaining_ttl(current)

                })

                current = current.next

            return {

                "policy": "LRU",

                "capacity": self.capacity,

                "size": len(self.cache),

                "hits": self.hits,

                "misses": self.misses,

                "evictions": self.evictions,

                "order": order

            }

    def _cleanup_expired(self):
        current = self.head.next

        while current != self.tail:
            next_node = current.next

            if self._is_expired(current):
                self._delete_node(current)

            current = next_node
