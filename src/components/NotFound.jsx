import React from 'react'
import { styled} from '@mui/material'

const Image = styled('img')`
    margin: 80px 0 0 30%;
    width: 30%;
   
`;


const NotFound = () => {
  return (
    <Image src='/404.png' alt='404 error' />
  )
}

export default NotFound