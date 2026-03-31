import React from 'react'

interface Props {
    title: string,
    content: string,
    commentsQty: number,
    tags: string[],
}

const Destructoring = ({ title, content, commentsQty, tags }: Props) => {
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
    </div>
  )
}

export default Destructoring