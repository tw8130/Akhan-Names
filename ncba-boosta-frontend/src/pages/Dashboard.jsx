import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardContent, Typography, Alert, Snackbar, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Wallet, AlertTriangle, ChevronRight, Menu, Bell } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [hasCrbIssue, setHasCrbIssue] = useState(false);
  const [showLimitRevision, setShowLimitRevision] = useState(true);

  const masterLimit = 5000000;
  const utilizedLimit = 1000000;
  const availableLimit = masterLimit - utilizedLimit;

  return (
    <div className="min-h-screen bg-ncba-light text-ncba-dark">
      {/* App Bar */}
      <div className="bg-ncba-brown text-white p-4 flex justify-between items-center shadow-md">
        <div className="flex items-center space-x-4">
          <IconButton color="inherit"><Menu /></IconButton>
          <img src="/src/assets/logo.png" alt="NCBA" className="h-8 brightness-0 invert" />
        </div>
        <IconButton color="inherit"><Bell /></IconButton>
      </div>

      <div className="p-4 max-w-lg mx-auto space-y-6 mt-4">
        {/* CRB Warning */}
        {hasCrbIssue && (
          <Alert severity="error" className="mb-4">
            <Typography variant="body2" fontWeight="bold">Account Restricted (CRB Issue)</Typography>
            <Typography variant="caption">You cannot draw funds at this time. Please resolve your CRB status to unlock your limit.</Typography>
          </Alert>
        )}

        {/* Master Limit Card - Revolving */}
        <Card sx={{ borderRadius: 3, boxShadow: 3, background: 'linear-gradient(135deg, #3F3532 0%, #2A2422 100%)', color: 'white' }}>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <Typography variant="subtitle1" color="rgba(255,255,255,0.7)">Master Available Limit</Typography>
              <Wallet size={20} className="text-ncba-yellow" />
            </div>

            <Typography variant="h3" fontWeight="bold">KES {availableLimit.toLocaleString()}</Typography>

            <div className="flex justify-between text-sm border-t border-white/20 pt-4 mt-4">
              <div>
                <Typography variant="caption" color="rgba(255,255,255,0.7)">Total Approved Limit</Typography>
                <Typography fontWeight="bold">KES {masterLimit.toLocaleString()}</Typography>
              </div>
              <div className="text-right">
                <Typography variant="caption" color="rgba(255,255,255,0.7)">Utilized Amount</Typography>
                <Typography fontWeight="bold">KES {utilizedLimit.toLocaleString()}</Typography>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="contained"
            fullWidth
            disabled={hasCrbIssue}
            onClick={() => navigate('/apply')}
            sx={{ backgroundColor: '#F9A826', color: '#3F3532', fontWeight: 'bold', '&:hover': { backgroundColor: '#e59a22' }, py: 1.5, borderRadius: 2 }}
          >
            Apply for Loan
          </Button>
          <Button
            variant="outlined"
            fullWidth
            sx={{ borderColor: '#3F3532', color: '#3F3532', fontWeight: 'bold', py: 1.5, borderRadius: 2 }}
          >
            Repay Loan
          </Button>
        </div>

        {/* Recent Activity */}
        <div>
          <Typography variant="h6" fontWeight="bold" className="mb-3">Recent Activity</Typography>
          <Card sx={{ borderRadius: 2, mb: 2 }}>
            <CardContent className="flex justify-between items-center p-4">
              <div>
                <Typography variant="subtitle2" fontWeight="bold">Loan Repayment</Typography>
                <Typography variant="caption" color="textSecondary">Oct 24, 2024 - 10:30 AM</Typography>
              </div>
              <Typography variant="subtitle2" color="success.main" fontWeight="bold">+ KES 50,000</Typography>
            </CardContent>
          </Card>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent className="flex justify-between items-center p-4">
              <div>
                <Typography variant="subtitle2" fontWeight="bold">Drawdown (EABL)</Typography>
                <Typography variant="caption" color="textSecondary">Oct 20, 2024 - 02:15 PM</Typography>
              </div>
              <Typography variant="subtitle2" color="error.main" fontWeight="bold">- KES 1,000,000</Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Limit Revision Consent Modal */}
      <Dialog open={showLimitRevision} onClose={() => setShowLimitRevision(false)} PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle fontWeight="bold">Limit Revision Approved!</DialogTitle>
        <DialogContent>
          <Typography variant="body2" mb={2}>
            Congratulations! Based on your excellent trading history, your Master Limit has been reviewed upwards from <strong>KES 3,000,000</strong> to <strong>KES 5,000,000</strong>.
          </Typography>
          <div className="bg-blue-50 p-3 rounded border border-blue-100 text-sm">
            Please read and accept the updated Terms and Conditions to utilize your new limit.
          </div>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setShowLimitRevision(false)} color="inherit">Later</Button>
          <Button onClick={() => setShowLimitRevision(false)} variant="contained" sx={{ backgroundColor: '#F9A826', color: '#3F3532', fontWeight: 'bold' }}>
            Accept & Sign
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
