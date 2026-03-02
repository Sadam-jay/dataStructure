//? Big O describes how the runtime of your code grows as the input size grows.

//! 1. $O(1)$ - Constant Time (Excellent)The operation takes the exact same amount of time,
//! regardless of how much data you have.

// const movies = ["Inception", "Interstellar", "Dune", "The Matrix"];

// Finding a movie by its specific index takes the same time
// whether the array has 4 items or 4 million items.

// function getFirstMovie(catalog) {
//   console.log(catalog[0]);
//   return catalog[0];
// }

//! 2. $O(n)$ - Linear Time (Fair)The runtime scales directly with the input size.
//! If the array is 10 times bigger, the loop runs 10 times longer.
// We have to check every single item in the worst-case scenario

// function findMovie(catalog, targetMovie) {
//   for (let i = 0; i < catalog.length; i++) {
//     if (catalog[i] === targetMovie) {
//       console.log("Movie found!");
//       return true;
//     }
//   }
//   console.log("Movie not found");
//   return false;
// }

//! 3. $O(n^2)$ - Quadratic Time (Poor)Usually the result of nested loops.
//! If the input increases by 10, the runtime increases by 100.
// This is what we try to avoid when building scalable backends.
// Comparing every item against every other item

// function findDuplicateIDs(studentIDs) {
//   for (let i = 0; i < studentIDs.length; i++) {
//     for (let j = i + 1; j < studentIDs.length; j++) {
//       if (studentIDs[i] === studentIDs[j]) {
//         console.log("Duplicate found!");
//       }
//     }
//   }
// }

// getFirstMovie(movies); // O(1)
// findMovie(movies, "Dune"); // O(n)
// findDuplicateIDs([123, 456, 789, 123]); // O(n^2)

//! The secret to DSA isn't just knowing how to use them, but knowing how
//! they work under the hood so you can choose the right one for performance.

// const continueWatching = ["Dune", "Inception", "Interstellar"];

// Removing "Dune" (index 0)
// continueWatching.shift();

// const studentsArray = [{ id: "A1", name: "Rahul" }, { id: "B2", name: "Priya" }];

// O(n) - Has to loop through the array to find the match
// const student = studentsArray.find(s => s.id === "B2");

// const studentsObject = {
//   A1: { name: "Rahul" },
//   B2: { name: "Priya" },
// };

// O(1) - Instant lookup! No looping required.
// const student = studentsObject["B2"];

//? Accessing by key: $O(1)
//? Inserting a new key/value: $O(1)
//? Deleting a key/value: $O(1)

//! Operation,  Array,                     Hash Map (Object)
//? Access,     O(1) (if index is known),  O(1) (by key)
//? Search,     O(n),                      O(1) (by key)
//? Insert,     "O(n) (at start/middle),   O(1) (at end)",O(1)
//? Delete,     "O(n) (at start/middle),   O(1) (at end)",O(1)

//! The Problem: The "Double Feature" Matcher
// Imagine you are building a feature for a movie application that recommends a
// "Double Feature." A user has exactly 220 minutes of free time, and you need to
// find two movies in your database whose combined runtimes equal exactly 220 minutes.

// Your Input: * An array of movie runtimes (in minutes): runtimes = [120, 90, 100, 85, 115]

// A target time: target = 220

// Your Goal:
// Return the indices (positions in the array) of the two movies that add up to the target.

//? Approach 1: The Brute Force (Nested Arrays)
// The most intuitive way to solve this is to take the first movie, and then compare
// it to every other movie in the list to see if they add up to 220. If not, move to the
// second movie, and check the rest of the list, and so on.

// function findDoubleFeatureBrute(runtimes, target) {
//   // Loop through every movie
//   for (let i = 0; i < runtimes.length; i++) {
//     // For each movie, loop through the REST of the movies
//     for (let j = i + 1; j < runtimes.length; j++) {
//       // Check if they equal the target
//       if (runtimes[i] + runtimes[j] === target) {
//         return [i, j]; // Found them! Return their indices.
//       }
//     }
//   }
//   return null; //! No match found
// }

// const runtimes = [120, 90, 100, 85, 115];
// console.log(findDoubleFeatureBrute(runtimes, 220)); // Output: [0, 2] (120 + 100)

//! Why this is a problem:
// This uses a nested loop. For every item, you loop through the remaining items.

// Time Complexity: O(n²). If your database has 10,000 movies, this function might
// perform up to 100,000,000 operations. Your server will struggle, and the user will
// be waiting for their screen to load.

// Space Complexity: O(1). We aren't storing any new data, so it's highly memory efficient.

//? Approach 2: The Hash Map Optimization
// To make this faster, we need to get rid of the second loop. We can do this using a
// JavaScript Object (Hash Map) to keep track of the movies we have already looked at.

//! The Logic:
// Instead of asking, "Does this movie plus any other movie equal 220?" We should ask,
// "I am looking at a 120-minute movie. That means I NEED a 100-minute movie to hit 220.
// Have I seen a 100-minute movie yet?"

// As we loop through the array just one time, we will store each movie in a
// Hash Map: { runtime: index }.

// function findDoubleFeatureOptimized(runtimes, target) {
//   // Create our Hash Map to store movies we've checked
//   const seenMovies = {};

//   // Loop through the array exactly ONCE
//   for (let i = 0; i < runtimes.length; i++) {
//     const currentRuntime = runtimes[i];

//     // Calculate what runtime we NEED to hit the target
//     const neededRuntime = target - currentRuntime;

//     // Check if that needed runtime is already in our Hash Map
//     if (seenMovies[neededRuntime] !== undefined) {
//       // If it is, we found our pair!
//       // Return the index of the needed movie, and our current index.
//       return [seenMovies[neededRuntime], i];
//     }

//     // If we haven't seen the needed movie, add the CURRENT movie to the Hash Map
//     // so it can be checked later.
//     seenMovies[currentRuntime] = i;
//   }

//   return null;
// }

// const runtimes = [120, 90, 100, 85, 115];
// console.log(findDoubleFeatureOptimized(runtimes, 220)); // Output: [0, 2]

//! Why this is brilliant:
// By using an Object to store the data, we turn a slow array search into an instant key lookup.

// Time Complexity: O(n). We only loop through the array once. If you have 10,000 movies,
// it takes at most 10,000 operations. This is a massive performance upgrade.

// Space Complexity: O(n). We sacrifice a little bit of memory to build the seenMovies object,
// but in modern web development, trading a little memory for a massive speed increase is
// almost always the right move.

//? The Multiple Pointers pattern is one of the most elegant and memory-efficient techniques in
// JavaScript.Instead of using nested loops (which kills your processing time) or creating
// entirely new duplicate arrays (which eats up your server's memory), you create two
// variables—pointers—that keep track of specific indices in the same array.These pointers
// usually start at opposite ends of an array and move toward the middle, or they start at
// the same end and move at different speeds.Let’s look at how to use this pattern to solve
// a very common problem.

//! The Problem: Reversing a Timeline In-PlaceSuppose you are rendering
// a timeline for a school management system. You fetch an array of a student's attendance
// logs, which arrive ordered from oldest to newest. For the dashboard, you need to reverse
// them so the newest logs appear first because we are building a brand new array.

// Your Input: * logs = ["Monday: Present", "Tuesday: Absent", "Wednesday: Present", "Thursday: Present", "Friday: Absent"]The Constraint: You must do this in-place. This means you cannot just do const newArray = [] and push items into it, because creating a duplicate array doubles the memory used (Space Complexity of $O(n)$). We want to achieve a Space Complexity of $O(1)$.Approach 1: The Naive Way (Nested loops or new arrays)If you didn't know the pointers pattern, you might be tempted to create a new array and loop backward, or use built-in methods that might abstract away memory-heavy operations depending on the engine.JavaScript// This works, but it takes up O(n) extra space in memory

//? Approach 1: The Naive Way (Nested loops or new arrays)
// If you didn't know the pointers pattern, you might be tempted to create a new array and
// loop backward, or use built-in methods that might abstract away memory-heavy operations
// depending on the engine.

// function reverseWithNewArray(logs) {
//   const reversed = [];
//   for (let i = logs.length - 1; i >= 0; i--) {
//     reversed.push(logs[i]);
//   }
//   return reversed;
// }

//? Approach 2: The Multiple Pointers PatternWe can solve this efficiently by placing
// one pointer at the beginning of the array (left) and one at the very end (right).
// We swap the values at those pointers, and then move the pointers one step closer
// to the center. We stop when the pointers meet.

// function reverseInPlace(logs) {
//   // Pointer 1: Starts at index 0
//   let left = 0;

//   // Pointer 2: Starts at the last index
//   let right = logs.length - 1;

//   // Keep swapping until the pointers cross or meet in the middle
//   while (left < right) {
//     // 1. Temporarily store the left value
//     let temp = logs[left];

//     // 2. Overwrite the left value with the right value
//     logs[left] = logs[right];

//     // 3. Overwrite the right value with the stored temp value
//     logs[right] = temp;

//     // Move the pointers inward for the next loop
//     left++;
//     right--;
//   }

//   // We modified the original array directly!
//   return logs;
// }

// const attendance = ["Mon: P", "Tue: A", "Wed: P", "Thu: P", "Fri: A"];
// console.log(reverseInPlace(attendance));
// Output: [ 'Fri: A', 'Thu: P', 'Wed: P', 'Tue: A', 'Mon: P' ]

// Why This is the StandardTime Complexity: $O(n)$. We only look at each item once.
// (Technically, we only loop through half the array, $O(n/2)$, which simplifies to $O(n)$
// in Big O notation).Space Complexity: $O(1)$ (Constant Time). We did not create a new array.
// We only created three tiny variables (left, right, and temp) regardless of whether the array
// has 5 items or 5 million. This is incredibly memory efficient.
