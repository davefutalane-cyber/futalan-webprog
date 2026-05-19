import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';

const monthlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const visits = [220, 248, 265, 292, 318, 344];
const completedReports = [12, 18, 19, 23, 26, 31];
const departmentLabels = ['IT', 'Marketing', 'Finance', 'Operations'];
const departmentScores = [92, 84, 88, 79];
const chartColors = ['#8db649', '#38bdf8', '#f59e0b', '#c084fc'];
const statCardSx = {
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '0 auto 0 0',
    width: 4,
    background: '#8db649',
  },
};

const reportItems = [
  {
    title: 'Monthly Activity',
    owner: 'Admin Team',
    status: 'Ready',
    progress: 100,
  },
  {
    title: 'User Engagement',
    owner: 'IT Department',
    status: 'Review',
    progress: 82,
  },
  {
    title: 'Department Summary',
    owner: 'Operations',
    status: 'Draft',
    progress: 64,
  },
];

const ReportsPage = () => {
  const totalVisits = visits.reduce((sum, value) => sum + value, 0);
  const totalReports = completedReports.reduce((sum, value) => sum + value, 0);
  const averageScore = Math.round(
    departmentScores.reduce((sum, value) => sum + value, 0) /
      departmentScores.length
  );

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box
        className="no-print"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 2,
          background:
            'linear-gradient(135deg, rgba(141,182,73,0.14), rgba(8,16,24,0.9) 45%, rgba(13,21,31,0.96))',
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Box>
          <Typography variant="overline" sx={{ color: '#b9d48a' }} fontWeight={700}>
            Operations Brief
          </Typography>
          <Typography variant="h4" fontWeight={900} gutterBottom>
            Reports Summary
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
            Exportable performance intelligence for activity, report readiness, and department quality scores.
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => window.print()}
          sx={{
            bgcolor: '#8db649',
            color: '#05070c',
            fontWeight: 800,
            textTransform: 'none',
            borderRadius: 2,
            '&:hover': { bgcolor: '#7aa63c' },
          }}
        >
          Print PDF
        </Button>
      </Box>

      <Box className="print-report" sx={{ display: 'grid', gap: 3 }}>
        <Card className="print-header">
          <CardContent>
            <Typography variant="overline" sx={{ color: '#b9d48a' }} fontWeight={700}>
              Lex Corp Systems
            </Typography>
            <Typography variant="h4" fontWeight={900}>
              System Activity Report
            </Typography>
            <Typography color="text.secondary">
              Consolidated command report for the current dashboard cycle.
            </Typography>
          </CardContent>
        </Card>

        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(3, 1fr)',
            },
          }}
        >
          <Card sx={statCardSx}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                Total Visits
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {totalVisits}
              </Typography>
              <Typography color="success.main" variant="body2">
                +26 this month
              </Typography>
            </CardContent>
          </Card>

          <Card sx={statCardSx}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                Completed Reports
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {totalReports}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                January to June
              </Typography>
            </CardContent>
          </Card>

          <Card sx={statCardSx}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                Department Score
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {averageScore}%
              </Typography>
              <LinearProgress
                value={averageScore}
                variant="determinate"
                sx={{ mt: 1.5, height: 8, borderRadius: 2 }}
              />
            </CardContent>
          </Card>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: '1.35fr 0.65fr' },
          }}
        >
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Monthly Report Trend
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
                Visits and completed reports by month.
              </Typography>
              <LineChart
                height={310}
                colors={chartColors}
                series={[
                  { data: visits, label: 'Visits' },
                  { data: completedReports, label: 'Reports' },
                ]}
                xAxis={[{ scaleType: 'point', data: monthlyLabels }]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Report Status
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
                Current report pipeline.
              </Typography>
              <PieChart
                height={250}
                colors={chartColors}
                series={[
                  {
                    innerRadius: 40,
                    paddingAngle: 3,
                    data: [
                      { id: 0, value: 6, label: 'Ready' },
                      { id: 1, value: 3, label: 'Review' },
                      { id: 2, value: 2, label: 'Draft' },
                    ],
                  },
                ]}
              />
            </CardContent>
          </Card>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
          }}
        >
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Department Performance
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
                Report quality score by department.
              </Typography>
              <BarChart
                height={280}
                colors={chartColors}
                series={[{ data: departmentScores, label: 'Score' }]}
                xAxis={[{ data: departmentLabels, scaleType: 'band' }]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Report Queue
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
                Active report items and their completion progress.
              </Typography>

              <Stack spacing={2}>
                {reportItems.map((report) => (
                  <Box key={report.title}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={2}
                    >
                      <Box>
                        <Typography fontWeight={700}>{report.title}</Typography>
                        <Typography color="text.secondary" variant="body2">
                          {report.owner}
                        </Typography>
                      </Box>
                      <Chip label={report.status} size="small" />
                    </Stack>
                    <LinearProgress
                      value={report.progress}
                      variant="determinate"
                      sx={{ mt: 1, height: 8, borderRadius: 2 }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default ReportsPage;
