import { createContext, useContext, useEffect, useState } from 'react';

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/site-data')
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load site data from API');
        return res.json();
      })
      .then((json) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteDataContext.Provider
      value={{
        data,
        loading,
        error,
        activeVideo,
        setActiveVideo,
        lightboxImage,
        setLightboxImage,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
