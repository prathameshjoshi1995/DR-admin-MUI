//src/components/Card
import { Card as MuiCard, CardContent } from '@mui/material';

const Card = ({ children, className, ...props }) => {
  return (
    <MuiCard 
      elevation={3}
      sx={{ 
        borderRadius: 3,
        border: 0,
        ...props.sx
      }}
      {...props}
    >
      <CardContent sx={{ 
        maxHeight: '70vh', 
        overflowY: 'auto',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none'
      }}>
        {children}
      </CardContent>
    </MuiCard>
  );
};

export default Card;
