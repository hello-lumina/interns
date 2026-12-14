import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

type PlaceCategory = "nature" | "architecture" | "other";

interface Place {
  id: number;
  name: string;
  favorite: boolean;
  category: PlaceCategory;
  description?: string;
}

const initialPlaces: Place[] = [
  { id: 1, name: "Latarnia morska", favorite: false, category: "architecture" },
  { id: 2, name: "Stary wiadukt", favorite: true, category: "architecture", description: "Ciekawe miejsce do zwiedzania" },
  { id: 3, name: "Leśne jezioro", favorite: false, category: "nature" },
];

const PLACE_CATEGORIES: PlaceCategory[] = ["nature", "architecture", "other"];

function isPlaceCategory(value: unknown): value is PlaceCategory {
  return value === "nature" || value === "architecture" || value === "other";
}

function getCategoryLabel(category: PlaceCategory): string {
  switch (category) {
    case "nature":
      return "Przyroda";
    case "architecture":
      return "Architektura";
    case "other":
      return "Inne";
    default: {
      const exhaustiveCheck: never = category;
      return exhaustiveCheck;
    }
  }
}

function parsePlace(value: unknown): Place | null {
  if (typeof value !== "object" || value === null) return null;
  if (!("id" in value) || typeof value.id !== "number") return null;
  if (!("name" in value) || typeof value.name !== "string") return null;
  if (!("favorite" in value) || typeof value.favorite !== "boolean") return null;

  const category =
    "category" in value && isPlaceCategory(value.category) ? value.category : "other";
  const description =
    "description" in value && typeof value.description === "string" ? value.description : undefined;

  return { id: value.id, name: value.name, favorite: value.favorite, category, description };
}

function loadPlaces(): Place[] {
  const saved = localStorage.getItem("places");
  if (!saved) return initialPlaces;

  let data: unknown;
  try {
    data = JSON.parse(saved);
  } catch {
    return initialPlaces;
  }

  if (!Array.isArray(data)) return initialPlaces;

  const items: unknown[] = data;
  const places: Place[] = [];
  for (const item of items) {
    const place = parsePlace(item);
    if (place) places.push(place);
  }
  return places;
}

export default function App() {
  const [places, setPlaces] = useState<Place[]>(loadPlaces);
  const [name, setName] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [category, setCategory] = useState<PlaceCategory>("other");
  const [description, setDescription] = useState<string>("");

const visiblePlaces = places.filter((place) => {
  const matchesSearch = place.name
    .toLowerCase()
    .includes(search.toLowerCase());

   return matchesSearch && (!onlyFavorites || place.favorite);
    });

  useEffect(() => {
    document.title = `Miejsca (${places.length})`;
  }, [places.length]);

  useEffect(() => {
    localStorage.setItem("places", JSON.stringify(places));
  }, [places]);

  function addPlace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;

    const newPlace = {
      id: Date.now(),
      name: name.trim(),
      favorite: false,
      category: category,
      description: description.trim() || undefined,
    };

    setPlaces([...places, newPlace]);
    setName("");
    setDescription("");
    setCategory("other");
  }

  function toggleFavorite(id: number) {
    const updatedPlaces = places.map((place) => {
      if (place.id === id){
        return{
          ...place,
          favorite: !place.favorite,
        };
      }
      return place;
    });
    setPlaces(updatedPlaces);
  }

  function removePlace(id: number) {
    setPlaces(places.filter((place) => place.id !== id));
  }
 
  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
  }

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function handleOnlyFavoritesChange(event: ChangeEvent<HTMLInputElement>) {
    setOnlyFavorites(event.target.checked);
  }

  function handleDescriptionChange(event: ChangeEvent<HTMLInputElement>) {
    setDescription(event.target.value);
  }

  function handleCategoryChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (isPlaceCategory(value)) {
      setCategory(value);
    }
  }

  return (
    <main className="app">
      <style>{`
        .app {
          width: 100%;
          max-width: 720px;
          margin: 40px auto;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        .form, .filters {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 20px;
        }

        input {
          padding: 10px;
        }

        button {
          padding: 10px;
          cursor: pointer;
        }

        .place {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #ddd;
        }
      `}</style>

      <h1>Moje miejsca</h1>

      <form className="form" onSubmit={addPlace}>
        <input
          type="text"
          placeholder="Nazwa miejsca"
          aria-label="Nazwa miejsca"
          value={name}
          onChange={handleNameChange}
        />
        <input
          type="text"
          placeholder="Opis (opcjonalnie)"
          aria-label="Opis miejsca"
          value={description}
          onChange={handleDescriptionChange}
        />
        <select value={category} onChange={handleCategoryChange} aria-label="Kategoria">
          {PLACE_CATEGORIES.map((option) => (
            <option key={option} value={option}>
              {getCategoryLabel(option)}
            </option>
          ))}
        </select>
        <button type="submit">Dodaj</button>
      </form>

      <div className="filters">
        <input
          type="search"
          placeholder="Szukaj miejsc..."
          aria-label="Szukaj"
          value={search}
          onChange={handleSearchChange}
        />

        <label>
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={handleOnlyFavoritesChange}
          />
          Tylko ulubione
        </label>
      </div>

      <p>Liczba miejsc: {places.length}</p>

      <ul>
        {visiblePlaces.map((place) => (
          <li className="place" key={place.id}>
            <div>
              <span>{place.name}</span>
              <span> · {getCategoryLabel(place.category)}</span>
              {place.description && <p>{place.description}</p>}
            </div>

            <div>
              <button 
              type="button"
              onClick={() => toggleFavorite(place.id)}
              aria-label={`Ulubione: ${place.name}`}
              aria-pressed={place.favorite}
              >
             {place.favorite ? "★" : "☆"}
              </button>

              <button 
              type="button"
              onClick={() => removePlace(place.id)}
              aria-label={`Usuń: ${place.name}`}
              >
                Usuń
              </button>
            </div>
          </li>
        ))}
      </ul>
      {visiblePlaces.length === 0 && <p>Brak miejsc.</p>}
    </main>
  );
}
