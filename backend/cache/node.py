import time


class Node:

    def __init__(self, key, value, ttl=None):
        self.key = key
        self.value = value

        self.prev = None
        self.next = None

        self.expire_at = None
        self.update_ttl(ttl)

    def update_ttl(self, ttl=None):
        if ttl is None:
            self.expire_at = None
        else:
            self.expire_at = time.time() + ttl