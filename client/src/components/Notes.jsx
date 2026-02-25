import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material'
import axios from 'axios';
import Search from './Search';

const Notes = () => {
    let [notes, setNotes] = useState([])
    let [loading, setLoading] = useState(false)
    let [error, setError] = useState("")

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                setError("")
                setLoading(true)
                let response = await axios.get("http://localhost:1818/note")
                setNotes(response.data)
            } catch (error) {
                setError(error.message || 'Failed to fetch notes');
            } finally {
                setLoading(false)
            }
        }
        fetchNotes()
    }, [])

    const View = () => {
        if (error) {
            return <Typography color='error'>{error}</Typography>
        } if (loading) {
            return <CircularProgress />
        }
        return <Search notes={notes} />
    }

    return (
        <div>
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                width: 'fit-content',
                gap: '15px'
            }}>
                <View />
            </Box>
        </div>
    );
}

export default Notes;
