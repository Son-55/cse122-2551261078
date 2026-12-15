const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.querySelector(".keypad");

const OPERATORS = ["+", "−", "×", "÷"];
let currentExpression = "";
let justEvaluated = false;

function formatDisplayExpression(expr) {
    return expr.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
}

function updateDisplay(resultText, isError) {
    if (!expressionEl || !resultEl) {
        return;
    }
    expressionEl.textContent = formatDisplayExpression(currentExpression);
    resultEl.textContent = resultText;
    resultEl.classList.toggle("is-error", Boolean(isError));
}

function getLastChar() {
    return currentExpression.slice(-1);
}

function getCurrentNumberSegment() {
    const parts = currentExpression.split(/[+−×÷()%]/);
    return parts[parts.length - 1];
}

function countOpenParens(expr) {
    let count = 0;
    for (const ch of expr) {
        if (ch === "(") count += 1;
        else if (ch === ")") count -= 1;
    }
    return count;
}

function clearAll() {
    currentExpression = "";
    justEvaluated = false;
    updateDisplay("0", false);
}

function backspace() {
    if (justEvaluated) {
        clearAll();
        return;
    }
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay(currentExpression ? "…" : "0", false);
}

function appendValue(value) {
    if (justEvaluated) {
        if (OPERATORS.includes(value) || value === "%") {
            const lastResult = resultEl && !resultEl.classList.contains("is-error") ? resultEl.textContent : "";
            currentExpression = lastResult && lastResult !== "0" ? lastResult : "0";
        } else {
            currentExpression = "";
        }
        justEvaluated = false;
    }

    const lastChar = getLastChar();

    if (value === ".") {
        const segment = getCurrentNumberSegment();
        if (segment.includes(".")) {
            return;
        }
        if (segment === "" || lastChar === "(") {
            currentExpression += "0.";
        } else if (lastChar === ")" || lastChar === "%") {
            currentExpression += "×0.";
        } else {
            currentExpression += ".";
        }
        updateDisplay("…", false);
        return;
    }

    if (OPERATORS.includes(value)) {
        if (currentExpression === "") {
            if (value === "−") {
                currentExpression = "−";
                updateDisplay("…", false);
            }
            return;
        }
        if (OPERATORS.includes(lastChar)) {
            if (lastChar === "−" && currentExpression.length === 1) {
                return;
            }
            currentExpression = currentExpression.slice(0, -1) + value;
        } else if (lastChar === "(") {
            if (value === "−") {
                currentExpression += value;
            } else {
                return;
            }
        } else {
            currentExpression += value;
        }
        updateDisplay("…", false);
        return;
    }

    if (value === "%") {
        if (currentExpression === "" || OPERATORS.includes(lastChar) || lastChar === "(" || lastChar === "%") {
            return;
        }
        currentExpression += "%";
        updateDisplay("…", false);
        return;
    }

    if (/^[0-9]$/.test(value)) {
        if (lastChar === ")" || lastChar === "%") {
            currentExpression += "×" + value;
        } else {
            currentExpression += value;
        }
        updateDisplay("…", false);
    }
}

function appendParenthesis() {
    if (justEvaluated) {
        currentExpression = "";
        justEvaluated = false;
    }

    const lastChar = getLastChar();
    const openCount = countOpenParens(currentExpression);

    if (openCount > 0 && (/[0-9)%]$/.test(lastChar))) {
        currentExpression += ")";
    } else if (/[0-9)%]$/.test(lastChar)) {
        currentExpression += "×(";
    } else {
        currentExpression += "(";
    }
    updateDisplay("…", false);
}

function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const ch = expr[i];

        if (ch === " ") {
            i += 1;
            continue;
        }

        if (/[0-9.]/.test(ch)) {
            let numStr = "";
            let dotCount = 0;
            while (i < expr.length && /[0-9.]/.test(expr[i])) {
                if (expr[i] === ".") {
                    dotCount += 1;
                    if (dotCount > 1) {
                        throw new Error("Số thập phân không hợp lệ");
                    }
                }
                numStr += expr[i];
                i += 1;
            }
            const parsed = Number(numStr);
            if (!Number.isFinite(parsed)) {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ type: "number", value: parsed });
            continue;
        }

        if (ch === "−" || ch === "-") {
            const prev = tokens[tokens.length - 1];
            const isUnary = !prev || prev.type === "operator" || prev.type === "lparen";
            if (isUnary) {
                tokens.push({ type: "number", value: 0 });
                tokens.push({ type: "operator", value: "-" });
            } else {
                tokens.push({ type: "operator", value: "-" });
            }
            i += 1;
            continue;
        }

        if (ch === "+") {
            tokens.push({ type: "operator", value: "+" });
            i += 1;
            continue;
        }

        if (ch === "×" || ch === "*") {
            tokens.push({ type: "operator", value: "*" });
            i += 1;
            continue;
        }

        if (ch === "÷" || ch === "/") {
            tokens.push({ type: "operator", value: "/" });
            i += 1;
            continue;
        }

        if (ch === "%") {
            tokens.push({ type: "percent" });
            i += 1;
            continue;
        }

        if (ch === "(") {
            tokens.push({ type: "lparen" });
            i += 1;
            continue;
        }

        if (ch === ")") {
            tokens.push({ type: "rparen" });
            i += 1;
            continue;
        }

        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
}

function toRPN(tokens) {
    const output = [];
    const ops = [];
    const precedence = { "+": 1, "-": 1, "*": 2, "/": 2 };

    for (const token of tokens) {
        if (token.type === "number" || token.type === "percent") {
            output.push(token);
        } else if (token.type === "operator") {
            while (
                ops.length > 0 &&
                ops[ops.length - 1].type === "operator" &&
                precedence[ops[ops.length - 1].value] >= precedence[token.value]
            ) {
                output.push(ops.pop());
            }
            ops.push(token);
        } else if (token.type === "lparen") {
            ops.push(token);
        } else if (token.type === "rparen") {
            while (ops.length > 0 && ops[ops.length - 1].type !== "lparen") {
                output.push(ops.pop());
            }
            if (ops.length === 0) {
                throw new Error("Ngoặc không khớp");
            }
            ops.pop();
        }
    }

    while (ops.length > 0) {
        const top = ops.pop();
        if (top.type === "lparen" || top.type === "rparen") {
            throw new Error("Ngoặc không khớp");
        }
        output.push(top);
    }

    return output;
}

function evaluateRPN(rpn) {
    const stack = [];

    for (const token of rpn) {
        if (token.type === "number") {
            stack.push(token.value);
        } else if (token.type === "percent") {
            if (stack.length < 1) {
                throw new Error("Biểu thức không hợp lệ");
            }
            stack.push(stack.pop() / 100);
        } else if (token.type === "operator") {
            if (stack.length < 2) {
                throw new Error("Biểu thức không hợp lệ");
            }
            const b = stack.pop();
            const a = stack.pop();
            let res;
            switch (token.value) {
                case "+":
                    res = a + b;
                    break;
                case "-":
                    res = a - b;
                    break;
                case "*":
                    res = a * b;
                    break;
                case "/":
                    if (b === 0) {
                        throw new Error("Không thể chia cho 0");
                    }
                    res = a / b;
                    break;
                default:
                    throw new Error("Phép tính không hợp lệ");
            }
            stack.push(res);
        }
    }

    if (stack.length !== 1 || !Number.isFinite(stack[0])) {
        throw new Error("Biểu thức không hợp lệ");
    }

    return stack[0];
}

function formatNumber(num) {
    const rounded = Number(num.toPrecision(12));
    return String(rounded);
}

function calculate() {
    if (!currentExpression.trim()) {
        updateDisplay("0", false);
        return;
    }

    const openCount = countOpenParens(currentExpression);
    let exprToEval = currentExpression;
    if (openCount > 0) {
        exprToEval += ")".repeat(openCount);
    }

    try {
        const tokens = tokenize(exprToEval);
        const rpn = toRPN(tokens);
        const result = evaluateRPN(rpn);
        currentExpression = exprToEval;
        justEvaluated = true;
        updateDisplay(formatNumber(result), false);
    } catch (error) {
        justEvaluated = true;
        updateDisplay(error.message || "Lỗi phép tính", true);
    }
}

if (keypadEl) {
    keypadEl.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) {
            return;
        }

        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === "clear") {
            clearAll();
        } else if (action === "paren") {
            appendParenthesis();
        } else if (action === "equals") {
            calculate();
        } else if (value) {
            appendValue(value);
        }
    });
}

document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key) || key === "%") {
        appendValue(key);
    } else if (key === "+") {
        appendValue("+");
    } else if (key === "-") {
        appendValue("−");
    } else if (key === "*") {
        appendValue("×");
    } else if (key === "/") {
        event.preventDefault();
        appendValue("÷");
    } else if (key === "(" || key === ")") {
        appendParenthesis();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        backspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearAll();
    }
});

clearAll();
