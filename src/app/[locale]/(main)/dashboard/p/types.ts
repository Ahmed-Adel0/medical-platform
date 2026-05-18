interface CustomTransition {
    type?: "spring" | "tween" | "inertia";
    stiffness?: number;
    damping?: number;
    duration?: number;
}

interface MotionState {
    opacity?: number;
    y?: number;
    transition?: CustomTransition;
}

export interface DashboardItemVariants {
    hidden?: MotionState;
    show?: MotionState;
}