import { Stack } from "./index.stack.js"

function evalRPN(tokens) {
    let stack = new Stack()
    for (const elem of tokens) {
        if (!isNaN(Number(elem))) stack.push(elem);
        else if (["+", "-", "*", "/"].includes(elem)) {

            if (stack.length < 2) return "Invalid equation";

            let last = Number(stack.pop());
            let secondLast = Number(stack.pop());

            switch (elem) {
                case "+":
                    stack.push(secondLast + last);
                    break;

                case "-":
                    stack.push(secondLast - last);
                    break;

                case "*":
                    stack.push(secondLast * last);
                    break;

                case "/":
                    stack.push(Math.trunc(secondLast / last));
                    break;
            }
        }
    }

    return stack.pop();
}