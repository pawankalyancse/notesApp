import React from 'react';
import {Stack, Chip} from '@mui/material'

const Tags = ({tags}) => {
    return (
        <Stack direction="row" gap={0.4}>
            {
                tags.map((tag, index) => (
                    <Chip key={index} label={tag} variant="outlined" color='primary' />
                ))
            }
        </Stack>
    );
}

export default Tags;
