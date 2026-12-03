/**
 * @file FormField.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-20
 */

import type { ReactNode } from "react";

import FormError from "../FormError/FormError";

import styles from "./FormField.module.css";

type Props = {
    label: string;
    htmlFor: string;
    error?: string;
    hint?: string;
    children: ReactNode;
};

/**
 * Provides a form field layout with a label,
 * input content and validation feedback.
 *
 * @param props - The form field configuration.
 * @param props.label - The visible field label.
 * @param props.htmlFor - The ID of the associated form input.
 * @param props.error - An optional validation error message.
 * @param props.hint - Optional instructions for the user.
 * @param props.children - The form input or other field content.
 */
export default function FormField({
    label, 
    htmlFor,
    error,
    hint,
    children,
}: Props) {
    return (
        <div className={styles.field}>
            <label htmlFor={htmlFor}>
                {label}
            </label>

            {children}

            {hint && (
                <small className={styles.hint}>
                    {hint}
                </small>
            )}

            <FormError message={error} />
        </div>
    );
}