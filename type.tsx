import { JSX } from "react";
import { ReactElement } from "react";

export interface navlinks {
  id: number;
  href: string;
  title: string;
}

export interface MobileMenuProps {
  open: boolean;
  handleClick: () => void;
}

export interface benefit {
  id: number;
  icon: JSX.Element;
  title: string;
  description: string;
}

export interface reviews {
  id: number;
  content: string;
  name: string;
}

export interface aboutcard {
  id: number;
  title: string;
  text: string;
}

export interface faq {
  value: string;
  question: string;
  answer: string;
}

export interface Social {
  id: number;
  logo: ReactElement;
  href: string;
}

export interface bg {
  backgroundImage: string;
  backgroundPosition?: string;
  backgroundSize?: string;
  backgroundRepeat: string;
}

export interface listings {
  id: number;
  image: string;
  title: string;
  description: string;
  tag: string;
}

export interface realtorcard {
  id: number;
  image: string;
  title: string;
}

export interface stat {
  id: number;
  icon: JSX.Element;
  end: number;
  delay: number;
  span: string;
  text: string;
}
