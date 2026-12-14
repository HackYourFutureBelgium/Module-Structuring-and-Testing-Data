Open a new window in Chrome,

then locate the **Console** tab.

Voila! You now have access to the [Chrome V8 Engine](https://www.cloudflare.com/en-gb/learning/serverless/glossary/what-is-chrome-v8/).
Just like the Node REPL, you can input JavaScript code into the Console tab and the V8 engine will execute it.

Let's try an example.

In the Chrome console,
invoke the function `alert` with an input string of `"Hello world!"`;

What effect does calling the `alert` function have?
Calling the alert() function displays a pop-up message box in the browser containing the specified text.

Now try invoking the function `prompt` with a string input of `"What is your name?"` - store the return value of your call to `prompt` in an variable called `myName`.
-A pop-up box appears asking: "What is your name?"
-Type your name into the input field.
-Click OK.
-Your answer is stored in the variable myName.

What effect does calling the `prompt` function have?
The prompt() function displays a pop-up dialog box asking the user to enter some information.

What is the return value of `prompt`?
-A string containing the text entered by the user if they click OK.
-null if they click Cancel.
