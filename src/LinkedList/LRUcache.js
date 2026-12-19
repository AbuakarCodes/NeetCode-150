/*
LRU CACHE NOTES

ORDER: LRU → Middle → MRU
This is the order we maintain in our Map.

- Inserting a new key makes it MRU (moves it to the end).
- A new key does NOT replace an existing key.
  It gets added at the end, and the LRU key (first key)
  is evicted if the cache is full.
- Every successful get() also makes that key MRU.

WHY MAP?
- JavaScript Map maintains insertion order.
- set() adds a new key at the end.
- delete() removes a key.
- delete() + set() moves an existing key to the end.
- keys().next().value gives the first key (LRU).

We use these Map properties to maintain LRU order
without manually implementing a Doubly Linked List.


put(1, 100) → [1]
put(2, 200) → [1, 2]
put(3, 300) → [1, 2, 3]
get(1)      → [2, 3, 1]       // 1 becomes MRU
put(4, 400) → [3, 1, 4]       // 2 evicted (LRU)
get(3)      → [1, 4, 3]       // 3 becomes MRU
put(5, 500) → [4, 3, 5]       // 1 evicted (LRU)

*/


class LRUCache {
    constructor(capacity) {
        this.cache = new Map();
        this.capacity = capacity;
    }
    get(key) {
        if (!this.cache.has(key)) return -1;

        const value = this.cache.get(key);

        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
            this.cache.set(key, value);
            return;
        }

        if (this.cache.size >= this.capacity) {
            const oldest = this.cache.keys().next().value;
            this.cache.delete(oldest);
            this.cache.set(key, value);
        } else {
            this.cache.set(key, value);
        }
    }
}

const lru = new LRUCache(2);

lru.put(1, 100);
lru.put(2, 200);

console.log(lru.get(1)); // 100
// Order: [2, 1]

lru.put(3, 300);
// Evicts key 2 (LRU)
// Order: [1, 3]

console.log(lru.get(2)); // -1

lru.put(1, 150);
// Updates key 1 and makes it MRU
// Order: [3, 1]

lru.put(4, 400);
// Evicts key 3 (LRU)
// Order: [1, 4]

console.log(lru.get(1)); // 150
console.log(lru.get(3)); // -1
console.log(lru.get(4)); // 400

// Final order: [1, 4]