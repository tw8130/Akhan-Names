import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField } from '@mui/material';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-ncba-brown text-white" style={{ backgroundImage: "url('/src/assets/bg.jpg')", backgroundSize: 'cover' }}>
      <div className="bg-white/10 p-8 rounded-xl backdrop-blur-md w-full max-w-md shadow-2xl">
        <div className="flex justify-center mb-6">
          <img src="/src/assets/logo.png" alt="NCBA BOOSTA" className="h-16" />
        </div>
        <h2 className="text-2xl font-bold text-center mb-8 text-ncba-yellow">Welcome to NCBA BOOSTA</h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
             <TextField
                fullWidth
                label="Phone Number or Account"
                variant="outlined"
                InputLabelProps={{ style: { color: '#ccc' } }}
                InputProps={{ style: { color: 'white', borderColor: 'white' } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.5)' },
                    '&:hover fieldset': { borderColor: '#F9A826' },
                    '&.Mui-focused fieldset': { borderColor: '#F9A826' },
                  },
                }}
             />
          </div>
          <div>
            <TextField
                fullWidth
                label="PIN"
                type="password"
                variant="outlined"
                InputLabelProps={{ style: { color: '#ccc' } }}
                InputProps={{ style: { color: 'white' } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.5)' },
                    '&:hover fieldset': { borderColor: '#F9A826' },
                    '&.Mui-focused fieldset': { borderColor: '#F9A826' },
                  },
                }}
             />
          </div>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ backgroundColor: '#F9A826', color: '#3F3532', fontWeight: 'bold', '&:hover': { backgroundColor: '#e59a22' } }}
            size="large"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-300">New to NCBA BOOSTA? <a href="#" className="text-ncba-yellow hover:underline">Sign up</a></p>
        </div>
      </div>
    </div>
  );
}
