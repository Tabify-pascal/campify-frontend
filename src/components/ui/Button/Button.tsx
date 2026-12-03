/**
 * @file Button.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Link, type LinkProps } from "react-router-dom";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "danger";

type ButtonAsLinkProps = LinkProps & {
  as?: "link";
  variant?: ButtonVariant;
};

type ButtonAsButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  as: "button";
  variant?: ButtonVariant;
};

type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

/**
 * Renders a styled navigation link depending on the props.
 *
 * @param props - The element type, visual variant and applicable
 * link or button attributes.
 */
export default function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = `${styles.button} ${styles[variant]} ${props.className ?? ""}`;

  // Remove component-specific props before forwarding native attributes.
  if (props.as === "button") {
    const { as, variant, className: _className, ...buttonProps } = props;

    return <button className={className} {...buttonProps} />;
  }

  const { as, variant: _variant, className: _className, ...linkProps } = props;

  return <Link className={className} {...linkProps} />;
}