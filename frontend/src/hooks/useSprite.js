import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';

export function useSprite(initialSize = 32) {
  const [sprite, setSprite] = useState(null);
  const [pixelData, setPixelData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  useEffect(() => {
    initializeSprite(initialSize);
  }, []);

  const initializeSprite = async (size) => {
    setLoading(true);
    try {
      const newSprite = await api.createSprite(size);
      setSprite(newSprite);
      setPixelData(newSprite.pixel_data);
    } catch (error) {
      console.error('Failed to create sprite:', error);
    } finally {
      setLoading(false);
    }
  };

  const updatePixels = useCallback(async (changes) => {
    if (!sprite) return;

    try {
      const result = await api.updatePixels(sprite.sprite_id, changes);

      // Update local pixel data
      const newPixelData = [...pixelData];
      changes.forEach(change => {
        if (change.y >= 0 && change.y < newPixelData.length &&
            change.x >= 0 && change.x < newPixelData[0].length) {
          newPixelData[change.y][change.x] = change.color;
        }
      });
      setPixelData(newPixelData);
      setCanUndo(true);
    } catch (error) {
      console.error('Failed to update pixels:', error);
    }
  }, [sprite, pixelData]);

  const undo = useCallback(async () => {
    if (!sprite) return;

    try {
      const result = await api.undo(sprite.sprite_id);
      setPixelData(result.pixel_data);
      setCanUndo(result.can_undo);
      setCanRedo(result.can_redo);
    } catch (error) {
      console.error('Failed to undo:', error);
    }
  }, [sprite]);

  const redo = useCallback(async () => {
    if (!sprite) return;

    try {
      const result = await api.redo(sprite.sprite_id);
      setPixelData(result.pixel_data);
      setCanUndo(result.can_undo);
      setCanRedo(result.can_redo);
    } catch (error) {
      console.error('Failed to redo:', error);
    }
  }, [sprite]);

  const changeSize = useCallback(async (newSize) => {
    await initializeSprite(newSize);
    setCanUndo(false);
    setCanRedo(false);
  }, []);

  return {
    sprite,
    pixelData,
    loading,
    canUndo,
    canRedo,
    updatePixels,
    undo,
    redo,
    changeSize
  };
}
