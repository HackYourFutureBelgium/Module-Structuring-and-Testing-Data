## Objects

In this activity, we'll explore some additional concepts that you'll encounter in more depth later on in the course.

Open the Chrome devtools Console, type in `console.log` and then hit enter

What output do you get?
ƒ log() { [native code] }

Now enter just `console` in the Console, what output do you get back?
Chrome displays the Console object.

Try also entering `typeof console`

Answer the following questions:

What does `console` store?
The console object stores methods and properties that allow developers to interact with the browser's developer console.

What does the syntax `console.log` or `console.assert` mean? In particular, what does the `.` mean?
The dot (.), the dot notation operator, is used to access a property or method belonging to an object.
-console.log means access the log method inside the console object.
-console.assert means access the assert method inside the console object.
