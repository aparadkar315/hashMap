function node(data, next) {
  return { data, next };
}

export function hashMap(loadF, cap) {
  let loadFactor = loadF;
  let capacity = cap;

  let buckets = new Array(capacity);
  clear();

  function hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }
    return hashCode;
  }

  function set(key, value) {
    if (length() / capacity > loadFactor) buckets = increaseCapacity();
    let hashCode = hash(key);
    let keyContainer = {};
    keyContainer[key] = value;
    if (buckets[hashCode] === null) {
      buckets[hashCode] = node(keyContainer, null);
      return buckets;
    }
    let temp = buckets[hashCode];
    let keysInNode = Object.keys(temp.data);
    if (keysInNode.includes(key)) {
      temp.data = keyContainer;
      return buckets;
    }
    while (temp.next !== null) {
      temp = temp.next;
      if (keysInNode.includes(key)) {
        temp.data = keyContainer;
        return buckets;
      }
    }
    temp.next = node(keyContainer, null);
    return buckets;
  }

  function get(key) {
    let hashCode = hash(key);
    let temp = buckets[hashCode];
    if (temp === null) return null;
    while (temp !== null) {
      const keysInNode = Object.keys(temp.data);
      if (keysInNode.includes(key)) {
        return temp.data[key];
      }
      temp = temp.next;
    }
    return null;
  }

  function has(key) {
    let hashCode = hash(key);
    let temp = buckets[hashCode];
    if (temp === null) return false;
    while (temp !== null) {
      const keysInNode = Object.keys(temp.data);
      if (keysInNode.includes(key)) {
        return true;
      }
      temp = temp.next;
    }
    return false;
  }

  function remove(key) {
    let hashCode = hash(key);
    let prev = null;
    let curr = buckets[hashCode];
    let keyinObj = Object.keys(curr.data);
    if (keyinObj[0] === key) {
      buckets[hashCode] = curr.next;
      return true;
    }
    while (curr.next !== null) {
      prev = curr;
      curr = curr.next;
      if (Object.keys(curr.data)[0] === key) {
        prev.next = curr.next;
        return true;
      }
    }
    if (Object.keys(curr.data) === key) {
      prev.next = curr.next;
      return true;
    }
    return false;
  }

  function length() {
    let i = 0;

    buckets.forEach((bucket) => {
      if (bucket !== null) {
        let temp = bucket;
        while (temp !== null) {
          temp = temp.next;
          i++;
        }
      }
    });
    return i;
  }

  function clear() {
    for (let i = 0; i < buckets.length; i++) {
      buckets[i] = null;
    }
  }

  function keys() {
    let keyArray = [];
    let i = 0;
    buckets.forEach((bucket) => {
      if (bucket !== null) {
        let temp = bucket;
        while (temp !== null) {
          const keysInNode = Object.keys(temp.data);
          keyArray[i] = keysInNode[0];
          temp = temp.next;
          i++;
        }
      }
    });
    return keyArray;
  }

  function values() {
    let valueArray = [];
    let i = 0;
    buckets.forEach((bucket) => {
      if (bucket !== null) {
        let temp = bucket;
        while (temp !== null) {
          const keysInNode = Object.values(temp.data);
          valueArray[i] = keysInNode[0];
          temp = temp.next;
          i++;
        }
      }
    });
    return valueArray;
  }

  function entries() {
    let entriesArray = [];
    let i = 0;
    buckets.forEach((bucket) => {
      if (bucket !== null) {
        let temp = bucket;
        while (temp !== null) {
          const objectInNode = Object.entries(temp.data);
          entriesArray[i] = objectInNode[0];
          temp = temp.next;
          i++;
        }
      }
    });
    return entriesArray;
  }

  function increaseCapacity() {
    capacity *= 2;
    let prevEntries = entries();
    buckets = new Array(capacity);
    clear();
    prevEntries.forEach((item) => {
      set(item[0], item[1]);
    });
    return buckets;
  }

  return {
    buckets,
    loadFactor,
    capacity,
    set,
    get,
    has,
    remove,
    length,
    clear,
    keys,
    values,
    entries,
    increaseCapacity,
  };
}
