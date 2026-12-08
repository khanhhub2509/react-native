import apiClient from '../api/customerAxiosInstance';

export function getBooks() {
  return apiClient.get('/books').then(({ data }) => data);
}

export function getBook(id) {
  return apiClient.get(`/books/${id}`).then(({ data }) => data);
}

export function createBook(fields, imageAsset) {
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') form.append(key, String(value));
  });

  if (imageAsset?.uri) {
    form.append('imageFile', {
      uri: imageAsset.uri,
      name: imageAsset.fileName ?? 'book-cover.jpg',
      type: imageAsset.mimeType ?? 'image/jpeg',
    });
  }

  return apiClient.post('/books/create', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(({ data }) => data);
}
