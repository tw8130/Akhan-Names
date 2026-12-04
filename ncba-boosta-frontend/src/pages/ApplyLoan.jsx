import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardContent, Typography, TextField, MenuItem, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function ApplyLoan() {
  const navigate = useNavigate();
  const [selectedAnchor, setSelectedAnchor] = useState('');
  const [amount, setAmount] = useState('');
  const [showMpesaRetry, setShowMpesaRetry] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const anchors = [
    { id: 'eabl', name: 'East African Breweries (EABL)' },
    { id: 'coca_cola', name: 'Coca-Cola Beverages' },
    { id: 'safaricom', name: 'Safaricom Dealers' }
  ];

  const handleApply = () => {
    // Simulate MPESA failure on first try for prototype purposes
    if (retryCount === 0) {
      setTimeout(() => setShowMpesaRetry(true), 1500);
    } else {
      alert("Loan processed successfully!");
      navigate('/dashboard');
    }
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    setShowMpesaRetry(false);
    handleApply(); // trigger again
  };

  return (
    <div className="min-h-screen bg-ncba-light text-ncba-dark">
      {/* App Bar */}
      <div className="bg-ncba-brown text-white p-4 flex items-center shadow-md">
        <IconButton color="inherit" onClick={() => navigate('/dashboard')} className="mr-2">
          <ArrowLeft />
        </IconButton>
        <Typography variant="h6" fontWeight="bold">Apply for Loan</Typography>
      </div>

      <div className="p-4 max-w-lg mx-auto space-y-6 mt-4">

        {/* Anchor Selection */}
        <Card sx={{ borderRadius: 2 }}>
          <CardContent>
            <Typography variant="subtitle2" fontWeight="bold" mb={2}>Select Anchor</Typography>
            <Typography variant="body2" color="textSecondary" mb={3}>
              Choose the anchor this loan drawdown is intended for. The funds will be disbursed directly to their account.
            </Typography>
            <TextField
              select
              fullWidth
              label="Select Anchor"
              value={selectedAnchor}
              onChange={(e) => setSelectedAnchor(e.target.value)}
              variant="outlined"
            >
              {anchors.map((anchor) => (
                <MenuItem key={anchor.id} value={anchor.id}>
                  {anchor.name}
                </MenuItem>
              ))}
            </TextField>
          </CardContent>
        </Card>

        {/* Amount Input */}
        <Card sx={{ borderRadius: 2 }}>
          <CardContent>
            <Typography variant="subtitle2" fontWeight="bold" mb={2}>Loan Details</Typography>
            <TextField
              fullWidth
              label="Amount to Drawdown (KES)"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              variant="outlined"
              placeholder="e.g. 500000"
            />
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-gray-500">Available Limit:</span>
              <span className="font-bold">KES 4,000,000</span>
            </div>
          </CardContent>
        </Card>

        <Button
          variant="contained"
          fullWidth
          onClick={handleApply}
          disabled={!selectedAnchor || !amount}
          sx={{ backgroundColor: '#F9A826', color: '#3F3532', fontWeight: 'bold', '&:hover': { backgroundColor: '#e59a22' }, py: 1.5, borderRadius: 2 }}
        >
          Confirm & Initiate STK Push
        </Button>
      </div>

      {/* MPESA Retry Modal */}
      <Dialog open={showMpesaRetry} onClose={() => {}} PaperProps={{ sx: { borderRadius: 3, p: 1 } }}>
        <DialogTitle fontWeight="bold" color="error.main">Transaction Failed</DialogTitle>
        <DialogContent>
          <Typography variant="body2" mb={2}>
            We did not receive a successful response from MPESA. This usually happens if the wrong PIN was entered or the prompt timed out.
          </Typography>
          <Typography variant="caption" color="textSecondary">
            Retry Attempts Remaining: {2 - retryCount}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => navigate('/dashboard')} color="inherit">Cancel</Button>
          <Button onClick={handleRetry} variant="contained" disabled={retryCount >= 2} sx={{ backgroundColor: '#F9A826', color: '#3F3532', fontWeight: 'bold' }}>
            Retry MPESA Prompt
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
