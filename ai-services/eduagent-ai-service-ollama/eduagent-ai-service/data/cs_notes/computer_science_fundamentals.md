# Computer Science Fundamentals

## Data structures and complexity

A data structure organizes values so a program can use them efficiently. An
array stores elements in indexed positions and provides constant-time access by
index, while inserting or removing an element in the middle may require
shifting later values. A linked list connects nodes with references; inserting
after a known node is inexpensive, but locating an item by position requires
walking the list.

A stack follows last-in, first-out order. `push` adds an item and `pop` removes
the most recently added item. A queue follows first-in, first-out order:
`enqueue` adds an item at the back and `dequeue` removes the oldest item.
Stacks are useful for undo history and function calls; queues are useful for
work waiting to be processed.

Big-O notation describes how an algorithm's resource use grows with input size.
`O(1)` is constant time, `O(log n)` grows logarithmically, `O(n)` grows
linearly, and `O(n^2)` often results from comparing every pair in a nested
loop. Big-O ignores constant factors and focuses on growth for large inputs.
When comparing algorithms, also consider memory, input assumptions, and
whether the data is already sorted.

## Recursion

Recursion solves a problem by calling the same function on a smaller instance.
Every recursive solution needs a base case that stops the calls and a recursive
case that makes progress toward that base case. For example, factorial can be
defined as `factorial(1) = 1` and `factorial(n) = n * factorial(n - 1)` for
positive `n`. Without a reachable base case, calls continue until the program
runs out of stack space.

To trace recursion, write down the argument for each call and then follow the
returns in reverse order. For a sum from 1 to `n`, the base case can be
`sum(0) = 0`, and the recursive case can be `sum(n) = n + sum(n - 1)`.
An iterative loop can often perform the same work with less call-stack use.

## Searching and sorting

Linear search checks values one at a time and works on unsorted data in
`O(n)` time. Binary search requires sorted data; it compares the target with
the middle value and discards half of the remaining range on each step,
giving `O(log n)` time. Its low runtime does not make it appropriate when the
data cannot be kept sorted or random access is unavailable.

Sorting arranges values according to an ordering. Merge sort divides input
into smaller parts, sorts them, then merges the parts in `O(n log n)` time;
its usual implementation requires additional memory. Insertion sort is simple
and can perform well on small or nearly sorted inputs, but its worst-case time
is `O(n^2)`. Choose an algorithm based on input size, memory constraints, and
the properties of the data.

## Object-oriented programming

A class defines the state and behavior that its objects share. An object is a
particular instance of a class. Encapsulation keeps related state and
operations together and limits direct access to implementation details.
Inheritance can express a specialized type, while composition builds behavior
by combining objects; composition often keeps designs more flexible.

An interface describes operations that implementing classes promise to
provide. Programming to an interface lets code work with different
implementations without depending on their internal representation. Good
object-oriented design aims for clear responsibilities and avoids adding
abstraction where a simple function or data structure is enough.

## Relational databases

A relational database stores data in tables. A primary key identifies a row,
and a foreign key links rows in related tables. SQL `SELECT` reads rows,
`WHERE` filters them, and `JOIN` combines related rows using matching keys.
Constraints such as `NOT NULL`, `UNIQUE`, and foreign keys help protect data
integrity.

Normalization organizes data to reduce unnecessary duplication and update
anomalies. Transactions group database operations so they commit together or
are rolled back together. Indexes can speed up searches and joins, but they
consume storage and add work to inserts and updates; create them for measured
query needs rather than indiscriminately.

## HTTP APIs

HTTP requests combine a method, a path, headers, and sometimes a body.
`GET` retrieves a resource, `POST` submits data or creates a resource, `PUT`
replaces or updates a resource, and `DELETE` removes a resource. A status code
communicates the result: `2xx` indicates success, `4xx` indicates a request or
authorization problem, and `5xx` indicates a server-side failure.

REST-style APIs represent resources with URLs and use JSON commonly for
request and response bodies. Clients should validate user input, handle
non-success status codes, and avoid assuming that a network request always
succeeds. Authentication credentials should be sent in protected headers and
never placed in URLs or logs.
