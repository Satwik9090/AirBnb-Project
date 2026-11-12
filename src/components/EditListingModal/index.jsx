import { useState } from 'react';
import api from '../../utils/api';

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
} from '../CreateListingModal/styledComponent';

const EditListingModal = ({ listing, onClose, onListingUpdated }) => {
  const [formData, setFormData] = useState({
    title: listing.title || '',
    description: listing.description || '',
    price: listing.price || '',
    location: listing.location || '',
    country: listing.country || '',
  });

  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);

  const [preview1, setPreview1] = useState(listing.img_url_1 || '');
  const [preview2, setPreview2] = useState(listing.img_url_2 || '');

  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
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
      setErrorMsg('Please select a JPG, PNG, WEBP, GIF or AVIF image.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Each image must be smaller than 5 MB.');
      e.target.value = '';
      return;
    }

    setErrorMsg('');

    const previewUrl = URL.createObjectURL(file);

    if (imageNumber === 1) {
      setImage1(file);
      setPreview1(previewUrl);
    } else {
      setImage2(file);
      setPreview2(previewUrl);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg('');
    setLoading(true);

    const uploadData = new FormData();

    uploadData.append('title', formData.title);
    uploadData.append('description', formData.description);
    uploadData.append('price', formData.price);
    uploadData.append('location', formData.location);
    uploadData.append('country', formData.country);

    // Only upload images if the host selected replacements.
    if (image1) {
      uploadData.append('img_url_1', image1);
    }

    if (image2) {
      uploadData.append('img_url_2', image2);
    }

    try {
      const response = await api.put(`/listings/${listing.id}`, uploadData);

      if (!response.data.success) {
        throw new Error(response.data.message || 'Unable to update listing.');
      }

      onListingUpdated();
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
          error.message ||
          'Something went wrong while updating the listing.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalOverlay>
      <ModalContent>
        <ModalHeader>
          Edit Listing
          <CloseButton type='button' onClick={onClose}>
            ×
          </CloseButton>
        </ModalHeader>

        <ListingForm onSubmit={handleSubmit}>
          <FormGroup>
            <label>Title</label>
            <FormInput
              type='text'
              name='title'
              value={formData.title}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Description</label>
            <FormTextarea
              name='description'
              value={formData.description}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Price per night</label>
            <FormInput
              type='number'
              name='price'
              value={formData.price}
              onChange={handleChange}
              min='1'
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Location</label>
            <FormInput
              type='text'
              name='location'
              value={formData.location}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Country</label>
            <FormInput
              type='text'
              name='country'
              value={formData.country}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <label>First Image</label>
            <FormInput
              type='file'
              accept='image/jpeg,image/png,image/webp,image/gif,image/avif'
              onChange={(e) => handleImageChange(e, 1)}
            />

            {preview1 && (
              <img
                src={preview1}
                alt='First listing preview'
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
            <label>Second Image (Optional)</label>
            <FormInput
              type='file'
              accept='image/jpeg,image/png,image/webp,image/gif,image/avif'
              onChange={(e) => handleImageChange(e, 2)}
            />

            {preview2 && (
              <img
                src={preview2}
                alt='Second listing preview'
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

          {errorMsg && <p className='error-message'>{errorMsg}</p>}

          <SubmitButton type='submit' disabled={loading}>
            {loading ? 'Updating...' : 'Save Changes'}
          </SubmitButton>
        </ListingForm>
      </ModalContent>
    </ModalOverlay>
  );
};

export default EditListingModal;
