import { TextInput } from "react-native";

function RegexInput(props) {
    const {
        onChangeText,
        onValidation,
        children,
        style,
        pattern,
        ...extraProps
    } = props;
    function handleValidation(value) {
        if (!pattern) return true;
        // string pattern, one validation rule
        if (typeof pattern === "string") {
            const condition = new RegExp(pattern, "g");
            return condition.test(value);
        }
        // array patterns, multiple validation rules
        if (typeof pattern === "object") {
            const conditions = pattern.map(rule => new RegExp(rule, "g"));
            return conditions.map(condition => condition.test(value));
        }
    }
    function onChange(value) {
        const isValid = handleValidation(value);
        onValidation && onValidation(isValid);
        onChangeText && onChangeText(value);
    }
    return (
        <TextInput
            style={style}
            onChangeText={value => onChange(value)}
            {...extraProps}
        >
            {children}
        </TextInput>
    );
}

export default RegexInput;
