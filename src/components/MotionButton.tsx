import { motion } from 'framer-motion';
import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

type BaseProps = {
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    as: 'a';
  };

type Props = ButtonAsButton | ButtonAsLink;

export default function MotionButton(props: Props) {
  const { children, className = '', ...rest } = props;

  const motionProps = {
    whileTap: { scale: 0.97 },
    transition: { duration: 0.15 },
    className,
  };

  if (props.as === 'a') {
    const { as: _a, ...linkProps } = rest as ButtonAsLink;
    return (
      <motion.a {...motionProps} {...linkProps}>
        {children}
      </motion.a>
    );
  }

  const { as: _b, ...buttonProps } = rest as ButtonAsButton;
  return (
    <motion.button type="button" {...motionProps} {...buttonProps}>
      {children}
    </motion.button>
  );
}
