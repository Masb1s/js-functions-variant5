function isRequired(value) {
    return value ? null : "Поле є обов'язковим";
}

function isEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str) ? null : "Невірний email";
}

function isPhoneUA(str) {
    return /^\+380\d{9}$/.test(str) ? null : "Невірний український номер телефону";
}

function minLength(n) {
    return function(str) {
        return str && str.length >= n ? null : `Мінімальна довжина: ${n}`;
    };
}

function maxLength(n) {
    return function(str) {
        return str && str.length <= n ? null : `Максимальна довжина: ${n}`;
    };
}

function isNumber(value) {
    return /^-?\d+(\.\d+)?$/.test(value) ? null : "Значення повинно бути числом";
}

function minValue(n) {
    return function(value) {
        return Number(value) >= n ? null : `Мінімальне значення: ${n}`;
    };
}

function maxValue(n) {
    return function(value) {
        return Number(value) <= n ? null : `Максимальне значення: ${n}`;
    };
}

function isIn(list) {
    return function(value) {
        return list.includes(value) ? null : `Значення повинно бути одним із: ${list.join(", ")}`;
    };
}

function createValidator(rules) {
    return function(value) {
        const errors = [];
        for (const rule of rules) {
            const err = rule(value);
            if (err) errors.push(err);
        }
        return errors;
    };
}

function validate(data, schema) {
    const result = {};
    for (const field in schema) {
        const validator = createValidator(schema[field]);
        const errors = validator(data[field]);
        if (errors.length > 0) result[field] = errors;
    }
    return result;
}

function formatErrors(errors) {
    let out = "";
    for (const field in errors) {
        out += `${field}:\n`;
        for (const err of errors[field]) out += `  - ${err}\n`;
    }
    return out.trim();
}

function runValidation() {
    const data = {
        username: document.getElementById("username").value.trim(),
        age: document.getElementById("age").value.trim(),
        role: document.getElementById("role").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim()
    };

    const schema = {
        username: [isRequired, minLength(3), maxLength(12)],
        age: [isRequired, isNumber, minValue(8), maxValue(130)],
        role: [isRequired, isIn(["admin", "user", "guest"])],
        email: [isRequired, isEmail],
        phone: [isRequired, isPhoneUA]
    };

    const errors = validate(data, schema);
    const output = document.getElementById("output");

    output.textContent = Object.keys(errors).length === 0
        ? "Валідація пройдена успішно!"
        : formatErrors(errors);
}
