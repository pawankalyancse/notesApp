import { useState } from 'react';
import { TextField, Box, Stack, Typography } from '@mui/material'
import Tags from './Tags';

const Search = ({ notes = [] }) => {

    let [query, setQuery] = useState("")

    const canTake = (note) => {
        if (!query) {
            return true
        }
        for (const tag of note.tags) {
            if (tag.toLowerCase().includes(query.toLowerCase())) {
                return true
            }
        }
        return false
    }

    const handleSearch = (event) => {
        setQuery(event.target.value);
    }

    const filteredNotes = notes.filter(canTake)

    return (
        <Box>
            <TextField label="Search Notes" onChange={handleSearch} />
            {
                filteredNotes.map((note) => (
                    <Stack key={note._id} border="1px solid " padding={2} margin={1} borderRadius={1}>
                        <Typography>{note.title}</Typography>
                        <Typography>{note.description}</Typography>
                        <Typography>{note.createdAt}</Typography>
                        <Tags tags={note.tags} />
                    </Stack>
                ))
            }
        </Box>
    );
}

export default Search;
