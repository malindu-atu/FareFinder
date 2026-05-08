import { useEffect, useRef, useState } from 'react';

/**
 * Attaches Google Places Autocomplete to an input ref.
 * Restricts results to Sri Lanka.
 * Returns the selected place's name + coordinates.
 */
export function usePlacesAutocomplete(onPlaceSelected) {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);

  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    autocompleteRef.current = new window.google.maps.places.Autocomplete(
      inputRef.current,
      {
        componentRestrictions: { country: 'lk' },
        fields: ['geometry', 'name', 'formatted_address']
      }
    );

    autocompleteRef.current.addListener('place_changed', () => {
      const place = autocompleteRef.current.getPlace();
      if (!place.geometry) return;

      onPlaceSelected({
        name: place.name || place.formatted_address,
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng()
      });
    });

    return () => {
      if (autocompleteRef.current) {
        window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [onPlaceSelected]);

  return inputRef;
}
