import react from "react"
import reactDom from "react-dom"
import { boxes } from "../boxes";


function Challenge() {

    const [on, setOn] = react.useState(boxes);
    return(
        <div>
            <h1>Challenge Component</h1>
        </div>

    )

}

reactDom.render(<Challenge />, document.getElementById("root"));