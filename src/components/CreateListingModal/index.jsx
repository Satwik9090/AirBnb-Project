import { useState } from 'react';

import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  CloseButton,
  ListingForm,
  FormGroup,
  FormInput,
  FormTextarea,
  SubmitButton,
} from './styledComponent';

const CreateListingModal = ({ onClose, onListingCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    country: '',
  });

  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);

  const [preview1, setPreview1] = useState('');
  const [preview2, setPreview2] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((previousData) => ({
      ...previousData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e, imageNumber) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/avif',
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a JPG, PNG, WEBP, GIF or AVIF image.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Each image must be smaller than 5 MB.');
      e.target.value = '';
      return;
    }

    setError('');

    const previewUrl = URL.createObjectURL(file);

    if (imageNumber === 1) {
      if (preview1) URL.revokeObjectURL(preview1);
      setImage1(file);
      setPreview1(previewUrl);
    } else {
      if (preview2) URL.revokeObjectURL(preview2);
      setImage2(file);
      setPreview2(previewUrl);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image1) {
      setError('Please select a main property image.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const uploadData = new FormData();

      uploadData.append('title', formData.title);
      uploadData.append('description', formData.description);
      uploadData.append('price', formData.price);
      uploadData.append('location', formData.location);
      uploadData.append('country', formData.country);

      uploadData.append('img_url_1', image1);

      if (image2) {
        uploadData.append('img_url_2', image2);
      }

      const response = await fetch('http://localhost:5000/api/listings', {
        method: 'POST',
        credentials: 'include',
        body: uploadData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to create listing.');
      }

      onListingCreated(data.listing);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <div>
            <h2>Create New Listing</h2>
            <p>Enter your hotel details to start hosting.</p>
          </div>

          <CloseButton type='button' onClick={onClose}>
            &times;
          </CloseButton>
        </ModalHeader>

        <ListingForm onSubmit={handleSubmit}>
          <FormGroup>
            <label>Hotel Name</label>
            <FormInput
              name='title'
              placeholder='Enter hotel name'
              value={formData.title}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Description</label>
            <FormTextarea
              name='description'
              placeholder='Describe your property...'
              value={formData.description}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Price Per Night (₹)</label>
            <FormInput
              type='number'
              name='price'
              placeholder='Enter price'
              min='1'
              step='0.01'
              value={formData.price}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <div className='form-row'>
            <FormGroup>
              <label>City</label>
              <FormInput
                name='location'
                placeholder='Enter city'
                value={formData.location}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <label>Country</label>
              <FormInput
                name='country'
                placeholder='Enter country'
                value={formData.country}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </div>

          <FormGroup>
            <label>Main Property Image *</label>

            <FormInput
              type='file'
              accept='image/jpeg,image/png,image/webp,image/gif,image/avif'
              onChange={(e) => handleImageChange(e, 1)}
              required
            />

            {preview1 && (
              <img
                src={preview1}
                alt='Main property preview'
                style={{
                  width: '100%',
                  maxHeight: '180px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  marginTop: '10px',
                }}
              />
            )}
          </FormGroup>

          <FormGroup>
            <label>Second Property Image (Optional)</label>

            <FormInput
              type='file'
              accept='image/jpeg,image/png,image/webp,image/gif,image/avif'
              onChange={(e) => handleImageChange(e, 2)}
            />

            {preview2 && (
              <img
                src={preview2}
                alt='Second property preview'
                style={{
                  width: '100%',
                  maxHeight: '180px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  marginTop: '10px',
                }}
              />
            )}
          </FormGroup>

          {error && <p className='error-message'>{error}</p>}

          <SubmitButton type='submit' disabled={loading}>
            {loading ? 'Uploading Images...' : 'Create Listing'}
          </SubmitButton>
        </ListingForm>
      </ModalContent>
    </ModalOverlay>
  );
};

export default CreateListingModal;
