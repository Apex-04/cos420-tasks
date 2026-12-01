import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function MultipleChoiceQuestion({
    options,
    expectedAnswer,
}: {
    options: string[];
    selectedChoice?: string;
    expectedAnswer: string;
}): React.JSX.Element {
    const [choice, setChoice] = useState<string>(options[0] || "");

    return (
        <div>
            <h3>Multiple Choice Question</h3>
            <Form.Group controlId="multipleChoiceSelect">
                <Form.Label>Select Answer:</Form.Label>
                <Form.Select
                    value={choice}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setChoice(e.target.value)
                    }
                >
                    {options.map((option: string) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </Form.Select>
            </Form.Group>
            {choice === expectedAnswer ? <span>✔️</span> : <span>❌</span>}
        </div>
    );
}
