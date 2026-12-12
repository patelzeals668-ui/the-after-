"use client";

import { Component, type ReactNode } from "react";
import SceneFallback from "./SceneFallback";

type Props = { children: ReactNode; label: string };
type State = { hasError: boolean };

export default class SceneBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return <SceneFallback label={`${this.props.label} (static view)`} />;
    return this.props.children;
  }
}
