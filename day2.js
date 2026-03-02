//? Sliding Window is actually a specialized version of the Multiple Pointers pattern.
// Instead of moving pointers independently, you use two pointers to create a "window"
// over a portion of your data. You then slide that entire window across the array to
// find a specific contiguous sequence.

//! The Problem: The Traffic Spike
// Imagine you are monitoring the health of an AWS EC2 instance for a backend project.
// You have an array of CPU utilization logs recorded every minute. You want to find
// the highest total CPU load over any consecutive 3-minute window to identify when
// the server was struggling the most.

// Your Input: * logs = [10, 20, 30, 80, 90, 20, 10] (CPU percentage per minute)

// k = 3 (The size of our window: 3 consecutive minutes)

//! Your Goal:
// Return the maximum sum of any 3 consecutive numbers in the array.

//! Approach 1: The Brute Force (Nested Loops)
// The naive approach is to look at the first minute, add the next two minutes to it,
// and record the sum. Then, move to the second minute, add the next two, and compare
// it to your previous max.

// The Code:

// function maxCpuLoadNaive(logs, k) {
//   if (logs.length < k) return null;

//   let maxSum = 0;

//   // We stop looping when there aren't enough items left to form a window of size 'k'
//   for (let i = 0; i <= logs.length - k; i++) {
//     let currentSum = 0;

//     // Loop 'k' times to add up the current window
//     for (let j = 0; j < k; j++) {
//       currentSum += logs[i + j];
//     }

//     // Update maxSum if the new window is larger
//     if (currentSum > maxSum) {
//       maxSum = currentSum;
//     }
//   }
//   return maxSum;
// }

// const logs = [10, 20, 30, 80, 90, 20, 10];
// console.log(maxCpuLoadNaive(logs, 3)); // Output: 200 (from 30 + 80 + 90)

//! Why this is a problem:
// We are doing repeated work. When calculating the first window (10 + 20 + 30 = 60),
// we add 20 and 30. When calculating the second window (20 + 30 + 80 = 130),
// we add 20 and 30 again.

// Time Complexity: O(n * k). If the array has 10,000 logs and you are looking
// for a 1,000-minute window, you are doing millions of unnecessary calculations.

// Approach 2: The Sliding Window Optimization
// Instead of recalculating the entire window every time we move forward, we can
// just take the sum of the previous window, subtract the element that fell off
// the left side, and add the new element that entered on the right side.

//! The Logic:
// Calculate the sum of the very first window (10 + 20 + 30 = 60).
// Slide the window one spot to the right.
// Subtract the old start (10) and add the new end (80). New sum: 60 - 10 + 80 = 130.

//! The Code:

// function maxCpuLoadOptimized(logs, k) {
//   if (logs.length < k) return null;

//   let maxSum = 0;
//   let tempSum = 0;

//   // 1. Create the very first window
//   for (let i = 0; i < k; i++) {
//     maxSum += logs[i];
//   }

//   // Set our temporary tracking sum to the first window's sum
//   tempSum = maxSum;

//   // 2. Slide the window across the rest of the array
//   for (let i = k; i < logs.length; i++) {
//     // Subtract the item leaving the window (i - k), add the item entering (i)
//     tempSum = tempSum - logs[i - k] + logs[i];

//     // Keep whichever sum is larger
//     maxSum = Math.max(maxSum, tempSum);
//   }

//   return maxSum;
// }

// console.log(maxCpuLoadOptimized([10, 20, 30, 80, 90, 20, 10], 3)); // Output: 200

//! Why this is brilliant:
// We completely eliminated the nested loop. We only loop over the array exactly once,
// doing basic arithmetic at each step.

// Time Complexity: O(n). Extremely fast, even with massive datasets.

// Space Complexity: O(1). We only store a couple of integer variables (maxSum and tempSum),
// so memory usage is virtually zero.

// Where else is this used?
// Finding the longest substring without repeating characters (very common string
// manipulation interview question).

// Calculating running averages (like a 7-day moving average for website traffic).

//? 1. The Stack: Last In, First Out (LIFO)
// Think of a stack of heavy plates in a cafeteria. You can only add a new plate to the
// very top, and you can only remove a plate from the very top. If you want the bottom
// plate, you have to take off all the plates above it first.

//! This is called LIFO: Last In, First Out.

//! Where is this used?
// You actually use this constantly in mobile app development. Think about navigation
// in React Native. When a user is on the Home screen and taps a movie to view its details,
// that new Detail screen is "pushed" onto the stack, covering the Home screen. If they tap
// an actor's profile, that Profile screen is "pushed" on top. When they hit the back button,
// the top screen is "popped" off, revealing the screen underneath.

//! You also see this in:
// The "Undo" feature in text editors.
// The JavaScript Call Stack (how JS manages function execution).

//! The JavaScript Implementation:
// Because we only care about the end of the array, Stacks are perfectly optimized for
// standard JS Arrays.

// class MovieNavigationStack {
//   constructor() {
//     this.screens = [];
//   }

//   // Add to the top
//   push(screenName) {
//     this.screens.push(screenName);
//     console.log(`Mapsd to ${screenName}`);
//   }

//   // Remove from the top
//   pop() {
//     if (this.screens.length === 0) return "No screens to pop!";
//     return this.screens.pop();
//   }

//   // Look at the top item without removing it
//   peek() {
//     return this.screens[this.screens.length - 1];
//   }
// }

// const nav = new MovieNavigationStack();
// nav.push("Home");
// nav.push("MovieDetails");
// nav.pop(); // Returns "MovieDetails", user is back on "Home"

// console.log("nav", nav);

//! Stack Time Complexity:
// Push (Add to top): $O(1)$
// Pop (Remove from top): $O(1)$
// Peek (View top item): $O(1)$
// Search: $O(n)$ (But if you are searching a stack, you are using the wrong data structure!)

//? 2. The Queue: First In, First Out (FIFO)
// A Queue is exactly what it sounds like: a line of people waiting. The first person to get
// in line is the first person to get served.

//! This is called FIFO: First In, First Out.

//! Where is this used?
// Queues are essential for backend architecture and background processing.

// Imagine your Node.js server needs to process a sudden flurry of incoming messages to a
// Telegram bot, or you need to dispatch 500 parental consent verification emails all at once.
// If your server tries to do them all simultaneously, it will crash. Instead, you "enqueue"
// each task into a line. A background worker then "dequeues" and processes them one by one,
// in the exact order they arrived.

//! The JavaScript Implementation (The Catch):
// We can simulate a queue using a standard array by adding to the back (push) and removing
// from the front (shift).

// class EmailQueue {
//   constructor() {
//     this.tasks = [];
//   }

//   // Add to the back of the line (Enqueue)
//   enqueue(emailTask) {
//     this.tasks.push(emailTask);
//   }

//   // Remove from the front of the line (Dequeue)
//   dequeue() {
//     if (this.tasks.length === 0) return "Queue is empty!";

//     // WARNING: This is O(n) in a standard Array!
//     return this.tasks.shift();
//   }
// }

// const mailer = new EmailQueue();
// mailer.enqueue("Consent Email: User A");
// mailer.enqueue("Consent Email: User B");
// mailer.dequeue(); // Processes User A first

//! Queue Time Complexity & The Array Problem:
// Enqueue (Add to back): $O(1)
// Dequeue (Remove from front): $O(n)
// ⚠️ Peek (View front item): $O(1)$

//? The Problem: Remember our Array lesson? When you use .shift() to remove the first item,
// JavaScript has to re-index every single remaining item in the array. If your Telegram
// bot has a queue of 10,000 messages, every single dequeue operation takes 10,000 shifts.
// That is highly inefficient.
