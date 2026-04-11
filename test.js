import { hashMap } from "./code.js";

let test = hashMap(0.75, 16);

test.buckets = test.set("apple", "red");
test.buckets = test.set("banana", "yellow");
test.buckets = test.set("carrot", "orange");
test.buckets = test.set("dog", "brown");
test.buckets = test.set("elephant", "gray");
test.buckets = test.set("frog", "green");
test.buckets = test.set("grape", "purple");
test.buckets = test.set("hat", "black");
test.buckets = test.set("ice cream", "white");
test.buckets = test.set("jacket", "blue");
test.buckets = test.set("kite", "pink");
test.buckets = test.set("lion", "golden");
test.buckets = test.set("lion", "silver");
test.buckets = test.set("ice cream", "pink");
test.buckets = test.set("cow", "white");
test.buckets = test.set("horse", "black");
test.buckets = test.set("snake", "yellow");
test.buckets = test.set("cat", "white");
test.buckets = test.set("parrot", "green");
test.buckets = test.set("star", "silver");
test.buckets = test.set("mars", "red");
test.buckets = test.set("mars", "orange");

console.log(test.length());
console.log(test.buckets);
console.log(test.get("cat"));
console.log(test.has("cat"));
console.log(test.keys());
console.log(test.remove("parrot"));
console.log(test.length());
console.log(test.keys());
console.log(test.values());
console.log(test.entries());
console.log(test.buckets[22]);
