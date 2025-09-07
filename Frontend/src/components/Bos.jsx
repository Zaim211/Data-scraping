import React from 'react'

const Bos = (props) => {
    const styles = {
        backgroundColor: props.on ? "#222222" : "transparent",
        aspectRatio: "1 / 1", 
    };
    return (
        <div
            onClick={() => props.toggle(props.id)}
            className='box'
            style={styles}
        >

    </div>
  )
}

export default Bos