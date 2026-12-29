import { useCallback, useEffect, useRef, useState } from 'react';
import { useProduct } from '../context/useProduct';
import type { Product } from '@/types/product';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/useCart';

export const useProductDetails = () => {
  const product = useProduct((state) => state.selectedProduct);
  const addCart = useCart((state) => state.addCart);
  const navigate = useNavigate();
  const [scrollWidth, setScrollWidth] = useState(0);
  const [selectedImage, setSelectedImage] = useState(product?.images[0]);
  const [isDragging, setIsDragging] = useState(false);

  const carouselContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (carouselContainerRef.current)
      setScrollWidth(
        carouselContainerRef.current.scrollWidth - carouselContainerRef.current.offsetWidth
      );
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setSelectedImage(product?.images[0]), 0);
    return () => clearTimeout(id);
  }, [product?.images]);

  const onDragStart = useCallback(() => setIsDragging(true), []);
  const onDragEnd = useCallback(() => setIsDragging(false), []);

  const handleClickSelectImage = useCallback(
    (index: number) => {
      if (!isDragging) setSelectedImage(product?.images[index]);
    },
    [isDragging, product?.images]
  );

  const handleClickPurchase = useCallback(
    (selectedProduct: Product) => {
      addCart(selectedProduct);
      navigate('/checkout');
    },
    [addCart, navigate]
  );

  return {
    scrollWidth,
    carouselContainerRef,
    selectedImage,
    handleClickPurchase,
    handleClickSelectImage,
    onDragStart,
    onDragEnd,
  };
};
