import React, { ReactNode } from 'react'

type Props = {
    children: ReactNode,
    className?: string,
    id?: string
}

function Section({ children, className = '', id }: Props) {
    return (
        <section id={id} className={`lg:px-20 ${className}`}>
            {children}
        </section>
    )
}

export default Section
