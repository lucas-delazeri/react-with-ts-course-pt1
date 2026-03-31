import React from 'react'

interface Props {
    title: string,
    content: string,
    commentsQty: number,
    tags: string[],

    category: Category
}

export enum Category {
    JS = "JavaScript",
    TS = "TypeScript",
    P = "Python",
}

const Destructoring = ({ title, content, commentsQty, tags, category }: Props) => {
  return (
    <div>
        <h2>{title}</h2>
        <p>{content}</p>
        <p>Comments quantity {commentsQty}</p>
        <div>
            {tags.map(tag => (
                <span><b>#{tag}</b></span>
            ))}
        </div>
        <h4>Category: {category}</h4>
    </div>
  )
}

export default Destructoring