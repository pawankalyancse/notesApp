import { useState } from "react"
import axios from "axios"

const UserForm = () => {

    let [title, setTitle] = useState("")
    let [description, setDescription] = useState("")
    let [tags, setTags] = useState("")

    const onChangeEvent = (event) => {
        if (event.target.name === "title") {
            setTitle(event.target.value);
            return
        } else if (event.target.name === "description") {
            setDescription(event.target.value);
        }
        else if (event.target.name === "tags") {
            setTags(event.target.value);
        }
    }

    const handleClickEvent = async () => {

        // const userNameEle = document.getElementById('title');
        // const title = userNameEle.value;
        // const passwordEle = document.getElementById('description');
        // const description = passwordEle.value;

        if (!title) {
            alert('title is required!');
            return
        }

        // if (!(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(title))) {
        //     alert('title must be a valid email')
        //     return
        // }
        
        if (!description) {
            alert('description is required!')
            return
        }

        // if (!(/^[@a-zA-Z0-9#]{8,}$/.test(description))) {
        //     alert('description must have 8 letters and only contain letters, numbers and @ or #')
        //     return
        // }
        let tagsArray = tags.split(",")
        console.log(tagsArray);

        tagsArray = tagsArray.map((tag) => tag.trim())
        console.log(tagsArray);

        try {
            let response = await axios.post('http://localhost:1818/note',{title, description, "tags": tagsArray})
            alert(`Notes Submitted Successfully with status ${response.status}`)
            console.log(response);

        } catch (error) {
            alert(`Notes failed to Submit with status ${error.response?.status}, error: ${error.response?.data?.message}`)
        }

    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '7px',
            border: '2px solid green',
            width: 'fit-content',
            padding: '10px',
            borderRadius: '11px',
        }}>
            <h1>User Login</h1>
            {/* <div>title: {title}</div>
            <div>description: {description}</div> */}
            <input onChange={onChangeEvent} placeholder="Enter title" name="title" />
            <input onChange={onChangeEvent} placeholder="Enter description" name="description" />
            <input onChange={onChangeEvent} placeholder="tags" name= "tags" />
            <button onClick={handleClickEvent}>Submit</button>
        </div>
    )
}

export default UserForm