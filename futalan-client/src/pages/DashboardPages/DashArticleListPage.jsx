import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import {
  createArticle,
  deleteArticle,
  getArticles,
  getCachedArticles,
  updateArticle,
} from '../../services/ArticleService';

const blankArticle = {
  name: '',
  title: '',
  image: '',
  content: '',
};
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

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const toFormArticle = (article) => ({
  ...article,
  content: article.content.join('\n'),
});

const toStoredArticle = (article) => ({
  ...article,
  name: article.name || slugify(article.title),
  content: article.content
    .split('\n')
    .map((paragraph) => paragraph.trim())
    .filter(Boolean),
});

const DashArticleListPage = () => {
  const [articles, setArticles] = useState(() => getCachedArticles());
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(blankArticle);
  const [editingArticle, setEditingArticle] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  useEffect(() => {
    let isActive = true;

    const loadArticles = async () => {
      try {
        const latestArticles = await getArticles();

        if (isActive) {
          setArticles(latestArticles);
          setFeedback('');
        }
      } catch (error) {
        if (isActive) {
          setFeedback(error.message);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadArticles();

    return () => {
      isActive = false;
    };
  }, []);

  const filteredArticles = useMemo(() => {
    const searchValue = search.toLowerCase();

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(searchValue) ||
        article.name.toLowerCase().includes(searchValue) ||
        article.content.join(' ').toLowerCase().includes(searchValue)
    );
  }, [articles, search]);

  const updateForm = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const updateEditingArticle = (field, value) => {
    setEditingArticle((currentArticle) => ({
      ...currentArticle,
      [field]: value,
    }));
  };

  const handleAddArticle = async () => {
    const article = toStoredArticle(form);

    if (!article.title || !article.name || !article.image || !article.content.length) {
      setFeedback('Please complete the title, slug, image, and content fields.');
      return;
    }

    try {
      const createdArticle = await createArticle(article);
      setArticles((currentArticles) => [createdArticle, ...currentArticles]);
      setForm(blankArticle);
      setIsAddDialogOpen(false);
      setFeedback('Article saved to MongoDB.');
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const handleSaveArticle = async () => {
    const article = toStoredArticle(editingArticle);

    if (!article.title || !article.name || !article.image || !article.content.length) {
      setFeedback('Please complete the title, slug, image, and content fields.');
      return;
    }

    try {
      const updatedArticle = await updateArticle(editingArticle.originalName, article);

      setArticles((currentArticles) =>
        currentArticles.map((item) =>
          item.name === editingArticle.originalName ? updatedArticle : item
        )
      );
      setEditingArticle(null);
      setFeedback('Article updated in MongoDB.');
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const handleDeleteArticle = async (name) => {
    try {
      await deleteArticle(name);
      setArticles((currentArticles) =>
        currentArticles.filter((article) => article.name !== name)
      );
      setFeedback('Article deleted from MongoDB.');
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const columns = [
    {
      field: 'image',
      headerName: 'Image',
      width: 110,
      sortable: false,
      renderCell: (params) => (
        <Box
          component="img"
          src={params.value}
          alt={params.row.title}
          sx={{
            width: 78,
            height: 48,
            borderRadius: 1,
            objectFit: 'cover',
          }}
        />
      ),
    },
    { field: 'title', headerName: 'Title', flex: 1, minWidth: 220 },
    { field: 'name', headerName: 'Slug', width: 180 },
    {
      field: 'summary',
      headerName: 'Summary',
      flex: 1,
      minWidth: 260,
      valueGetter: (value, row) => row.content[0],
    },
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filterable: false,
      width: 170,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            onClick={() =>
              setEditingArticle({
                ...toFormArticle(params.row),
                originalName: params.row.name,
              })
            }
          >
            Edit
          </Button>
          <Button
            color="error"
            size="small"
            variant="outlined"
            onClick={() => handleDeleteArticle(params.row.name)}
          >
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box
        sx={{
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 2,
          background:
            'linear-gradient(135deg, rgba(141,182,73,0.14), rgba(8,16,24,0.9) 45%, rgba(13,21,31,0.96))',
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Typography variant="overline" sx={{ color: '#b9d48a' }} fontWeight={700}>
          Content Control
        </Typography>
        <Typography variant="h4" fontWeight={900} gutterBottom>
          Dashboard Articles
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
          Review, search, edit, and publish MongoDB article records used by the public knowledge archive.
        </Typography>
      </Box>

      {feedback && (
        <Card>
          <CardContent>
            <Typography color="text.secondary">{feedback}</Typography>
          </CardContent>
        </Card>
      )}

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
        }}
      >
        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Total Articles
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {articles.length}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Filtered Articles
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {filteredArticles.length}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Data Source
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              MongoDB
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Card>
        <CardContent>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ mb: 2 }}
          >
            <TextField
              label="Search articles"
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              sx={{ flex: 1 }}
            />
            <Button
              variant="contained"
              onClick={() => {
                setForm(blankArticle);
                setIsAddDialogOpen(true);
              }}
              sx={{
                bgcolor: '#8db649',
                color: '#05070c',
                fontWeight: 800,
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': { bgcolor: '#7aa63c' },
              }}
            >
              Add Article
            </Button>
          </Stack>

          <Box sx={{ height: 500, width: '100%' }}>
            <DataGrid
              rows={filteredArticles}
              columns={columns}
              getRowId={(row) => row.name}
              loading={isLoading}
              initialState={{
                pagination: { paginationModel: { pageSize: 5 } },
              }}
              pageSizeOptions={[5, 10]}
              disableRowSelectionOnClick
            />
          </Box>
        </CardContent>
      </Card>

      <Dialog
        fullWidth
        maxWidth="md"
        open={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
      >
        <DialogTitle>Add Article</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Title"
              required
              value={form.title}
              onChange={(event) => updateForm('title', event.target.value)}
            />
            <TextField
              label="Slug"
              helperText="Leave blank to generate from the title."
              value={form.name}
              onChange={(event) => updateForm('name', slugify(event.target.value))}
            />
            <TextField
              label="Image URL"
              required
              value={form.image}
              onChange={(event) => updateForm('image', event.target.value)}
            />
            <TextField
              label="Content"
              required
              multiline
              minRows={4}
              value={form.content}
              onChange={(event) => updateForm('content', event.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddArticle}>
            Save Article
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        fullWidth
        maxWidth="md"
        open={Boolean(editingArticle)}
        onClose={() => setEditingArticle(null)}
      >
        <DialogTitle>Edit Article</DialogTitle>
        <DialogContent>
          {editingArticle && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField
                label="Title"
                required
                value={editingArticle.title}
                onChange={(event) =>
                  updateEditingArticle('title', event.target.value)
                }
              />
              <TextField
                label="Slug"
                required
                value={editingArticle.name}
                onChange={(event) =>
                  updateEditingArticle('name', slugify(event.target.value))
                }
              />
              <TextField
                label="Image URL"
                required
                value={editingArticle.image}
                onChange={(event) =>
                  updateEditingArticle('image', event.target.value)
                }
              />
              <TextField
                label="Content"
                required
                multiline
                minRows={4}
                value={editingArticle.content}
                onChange={(event) =>
                  updateEditingArticle('content', event.target.value)
                }
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingArticle(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveArticle}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DashArticleListPage;
