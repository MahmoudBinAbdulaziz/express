// Assignment 3 - Part 1

// ===================== Part 1: Node Internals (3 Grades) =====================

//#region Q1
// What is the Node.js Event Loop? (0.5 Grade)
/*
the event loop is what makes node able to do non blocking operations even tho javascript
is single threaded. basically it keeps checking if the call stack is empty, and when it is
it takes the next callback that is ready and puts it on the stack to run. so node doesnt
have to wait for slow things like reading files or network requests, it just continues
and comes back to them when they finish.

the event loop works in phases: timers (setTimeout and setInterval callbacks), pending
callbacks, idle/prepare (internal), poll (new I/O events), check (setImmediate) and
close callbacks. process.nextTick and promises run between these phases.
*/
//#endregion

//#region Q2
// What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)
/*
libuv is a C library that node uses to handle async I/O, it works on windows, linux and mac.
it is the one that actually implements the event loop. it also gives node the thread pool
for the heavy tasks that the OS cant do asynchronously like file system, crypto, zlib and
dns lookup. and for network stuff (tcp, udp) it uses the OS mechanisms like epoll on linux
and IOCP on windows.

so v8 runs our js code and libuv is what handles the async part behind the scenes.
*/
//#endregion

//#region Q3
// How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)
/*
when we call an async function like fs.readFile, the js code runs on the main thread in v8,
then node sees its async so it hands it to libuv. libuv either gives it to the OS (for
network) or to a thread from the thread pool (for files, crypto..). the main thread doesnt
wait and keeps running the rest of the code. when the operation finishes its callback goes
to the event queue, and the event loop takes it and runs it when the call stack is empty.

example:
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// prints 1 3 2 because the callback waits until the main code is done
*/
//#endregion

//#region Q4
// What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)
/*
the call stack is where the functions that are currently running are kept. when a function
is called it gets pushed and when it returns its popped (last in first out). js has only one
call stack so it can only do one thing at a time.

the event queue is where callbacks wait after their async operation is done (timers, I/O
etc). they stay there until the call stack is empty.

the event loop is the thing that connects them, it keeps checking if the stack is empty and
if yes it moves the first callback from the queue to the stack.
*/
//#endregion

//#region Q5
// What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)
/*
the thread pool is a group of worker threads that libuv manages. node uses it for heavy
tasks so they dont block the main thread, for example fs operations, crypto functions like
pbkdf2, zlib and dns.lookup.

the default size is 4 threads, so if more than 4 tasks come at the same time the rest wait
until a thread is free. we can change it with the UV_THREADPOOL_SIZE environment variable
(max 1024), for example:

UV_THREADPOOL_SIZE=8 node index.js

or inside the code, but it has to be at the top before the pool is used:
process.env.UV_THREADPOOL_SIZE = 8;
*/
//#endregion

//#region Q6
// How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)
/*
blocking code is sync, so the next line cant run until the current one finishes. since node
has only one main thread, a blocking operation freezes everything and other requests have to
wait. example is fs.readFileSync or a really long loop.

const data = fs.readFileSync("file.txt");
console.log(data);
console.log("Done"); // has to wait for the file first

non blocking code gets sent to libuv / the OS / the thread pool and the main thread keeps
running the next lines right away. when its done the callback (or promise) is handled by the
event loop. example is fs.readFile.

fs.readFile("file.txt", (err, data) => {
  console.log(data);
});
console.log("Done"); // prints before the file content

this is why node can handle a lot of requests at the same time, and why we should avoid
sync functions in servers.
*/
//#endregion
