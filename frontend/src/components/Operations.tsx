import { useState } from "react";

import Button from "./ui/Button";
import Input from "./ui/Input";

type OperationsProps = {
  onPut: (
    key: string,
    value: string,
    ttl?: number
  ) => Promise<void>;

  onGet: (
    key: string
  ) => Promise<void>;

  onDelete: (
    key: string
  ) => Promise<void>;
};

export default function Operations({
  onPut,
  onGet,
  onDelete,
}: OperationsProps) {

  const [key, setKey] = useState("");

  const [value, setValue] = useState("");

  const [ttl, setTTL] = useState("");

  return (
    <div className="space-y-4">

      <Input
        label="Key"
        value={key}
        placeholder="user1"
        onChange={setKey}
      />

      <Input
        label="Value"
        value={value}
        placeholder="Chirag"
        onChange={setValue}
      />

      <Input
        label="TTL (optional)"
        value={ttl}
        placeholder="30"
        onChange={setTTL}
      />

      <Button
        onClick={() =>
          onPut(
            key,
            value,
            ttl === ""
              ? undefined
              : Number(ttl)
          )
        }
      >
        PUT
      </Button>

      <Button
        variant="secondary"
        onClick={() =>
          onGet(key)
        }
      >
        GET
      </Button>

      <Button
        variant="danger"
        onClick={() =>
          onDelete(key)
        }
      >
        DELETE
      </Button>

    </div>
  );
}