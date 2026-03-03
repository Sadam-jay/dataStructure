//? Linked List

//! The Problem with Arrays (A Quick Recap)
// In an Array, every item sits right next to each other in a continuous block of memory. This is
// great for finding the 5th item instantly ($O(1)$), but terrible for removing the 1st item,
// because every single item behind it has to physically step forward in memory to fill the gap
// ($O(n)$).

//! The Solution: The Linked List
// A Linked List abandons the idea of continuous memory. Instead, items (called Nodes) can be
// scattered anywhere in your computer's memory.

// How do they stay organized? By pointing to each other.

// Think of it like a scavenger hunt. The first clue doesn't sit right next to the second clue.
// Instead, the first clue simply contains the address of where to find the second clue.

//! Every Node in a Linked List contains exactly two things:
// Value: The actual data you want to store (e.g., a number, a string, or an object).
// Next: A pointer (or reference) to the next Node in the list.

//! The JavaScript Implementation
// Because JavaScript doesn't have a built-in Linked List, we get to build one using JavaScript
// Classes.

//! First, we create the blueprint for a single Node:

// class Node {
//   constructor(value) {
//     this.value = value;
//     this.next = null; // By default, it doesn't point to anything yet
//   }
// }

//! Next, we create the blueprint for the List itself. The List really only needs to keep track
// of three things to manage the whole chain:
// Head: The very first Node.
// Tail: The very last Node.
// Length: How many Nodes are in the list.

// class LinkedList {
//   constructor() {
//     this.head = null;
//     this.tail = null;
//     this.length = 0;
//   }
// }

//! Why This Solves the Queue Problem ($O(1)$ Dequeue)
// Imagine you are running a Node.js backend for a Telegram bot. Suddenly, a group goes viral,
// and your server receives 5,000 commands at the exact same time.

// If you put those commands into an Array-based Queue, every time your server processes and
// removes the first command (.shift()), JavaScript has to re-index the other 4,999 commands.
// It will freeze your server.

//! How a Linked List handles it:
// If your Queue is built on a Linked List, removing the first item is incredibly simple.
// You just tell the List that the head is now whatever the second item was.

// Pseudo-logic for removing the first item (Dequeue)
// const nodeToRemove = this.head;
// this.head = nodeToRemove.next; // The 2nd item is now the 1st item!
// this.length--;

// No shifting. No re-indexing. It takes the exact same amount of time to remove the first
// item whether your bot has 5 messages in the queue or 5 million. It is pure $O(1)$ Constant Time.

//! The Trade-Off (The Bad)
// In programming, there is always a trade-off. By breaking free from continuous memory to get fast
// insertions and deletions at the ends of our list, we lose instant lookups.

// If you want to find the 50th item in an Array, the computer jumps straight there ($O(1)$).
// If you want to find the 50th item in a Linked List, you must start at the head and follow
// the next pointers one by one, 50 times.
//! Accessing by index: $O(n)$ (Linear Time)

//! Operation,               Array,    Linked List
// Access (by index),       O(1),     O(n)
// Search (by value),       O(n),     O(n)
// Insert/Remove (at start),O(n),     O(1)
// Insert/Remove (at end),  O(1),     O(1)

//? Let's wire up that Linked List.
// By building a custom Queue using a Linked List, we get that magical $O(1)$ constant
// time for every single message.

//! The Code: An $O(1)$ Queue
// First, we need our Node class. This is the container for each individual notification.

// class Node {
//   constructor(value) {
//     this.value = value;
//     this.next = null; // Doesn't point to anyone yet
//   }
// }

// Now, we build the Queue itself. We only need to keep track of the head (the front
// of the line), the tail (the back of the line), and the length.

// class NotificationQueue {
//   constructor() {
//     this.head = null;
//     this.tail = null;
//     this.length = 0;
//   }

//   // 1. ADD TO THE BACK (Enqueue)
//   enqueue(value) {
//     const newNode = new Node(value);

//     if (this.length === 0) {
//       // If the line is empty, the new node is BOTH the front and the back
//       this.head = newNode;
//       this.tail = newNode;
//     } else {
//       // Tell the current last person in line to point to the new person
//       this.tail.next = newNode;
//       // Officially make the new person the back of the line
//       this.tail = newNode;
//     }

//     this.length++;
//     return this;
//   }

//   // 2. REMOVE FROM THE FRONT (Dequeue)
//   dequeue() {
//     if (this.length === 0) return null; // Nothing to remove

//     // Save the current front item so we can return its data later
//     const nodeToRemove = this.head;

//     // The magic step: Move the front of the line to the SECOND item
//     this.head = this.head.next;
//     this.length--;

//     // Safety check: If we just removed the very last item, reset the tail
//     if (this.length === 0) {
//       this.tail = null;
//     }

//     // Return the actual data we just processed
//     return nodeToRemove.value;
//   }
// }

//! How it Runs in Production
// When we execute this, notice how we are never looping through the data.
// We are simply updating pointers.

// const dispatcher = new NotificationQueue();

//! 1. Queueing the tasks is instant: O(1)
// dispatcher.enqueue({ type: "Telegram", user: "Staff_A", msg: "School closed" });
// dispatcher.enqueue({ type: "FCM", user: "Parent_B", msg: "School closed" });
// dispatcher.enqueue({ type: "Twilio", user: "Driver_C", msg: "Route canceled" });
// dispatcher.enqueue({ type: "FCM", user: "Parent_D", msg: "School closed" });
// dispatcher.enqueue({ type: "FCM", user: "Parent_E", msg: "School closed" });

//! 2. Processing the first task is also instant: O(1)
// const taskToProcess = dispatcher.dequeue();
// const taskToProcess2 = dispatcher.dequeue();
// const taskToProcess3 = dispatcher.dequeue();
// const taskToProcess4 = dispatcher.dequeue();
// const taskToProcess5 = dispatcher.dequeue();
// console.log(`Sending ${taskToProcess.type} to ${taskToProcess.user}`);
// console.log(`Sending ${taskToProcess2.type} to ${taskToProcess2.user}`);
// console.log(`Sending ${taskToProcess3.type} to ${taskToProcess3.user}`);
// console.log(`Sending ${taskToProcess4.type} to ${taskToProcess4.user}`);
// console.log(`Sending ${taskToProcess5.type} to ${taskToProcess5.user}`);
// Output: "Sending Telegram to Staff_A"

// console.log(dispatcher);

// The head is now automatically pointing to the FCM task, with zero shifting.
