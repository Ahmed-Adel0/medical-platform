import React, { ReactNode } from 'react'
type Props = {
    children: ReactNode
    className?: string,
}
function H3({ className, children = '' }: Props) {
    return (
        <h3 className={`${className} flex items-center gap-2 text-base font-semibold text-foreground mb-5 pb-3 border-b border-border`}>
            <>
                {children}
            </>
        </h3>
    )
}

export default H3
