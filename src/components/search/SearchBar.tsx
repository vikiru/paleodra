'use client';

import { Search, X } from 'lucide-react';
import { memo } from 'react';

import type { SearchIndex } from '@/types/SearchIndex';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSearchSuggestions } from '@/hooks/useSearchSuggestions';

type SearchBarProps = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  showSuggestions?: boolean;
  disabled?: boolean;
};

export const SearchBar = memo(function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search dinosaurs...',
  className = '',
  showSuggestions = true,
  disabled = false,
}: SearchBarProps) {
  const { suggestions, showSuggestions: showLocalSuggestions, hideSuggestions } = useSearchSuggestions();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange?.(newValue);
  };

  const handleSuggestionClick = (suggestion: SearchIndex) => {
    onChange?.(suggestion.name);
    hideSuggestions();
  };

  return (
    <section className={`relative max-w-3xl flex-1 ${className}`} id="search-bar">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-5 w-5 text-muted-foreground" />
      </div>
      <Input
        className="pr-10 pl-10"
        disabled={disabled}
        onChange={handleInputChange}
        placeholder={placeholder}
        value={value}
      />
      {value && onChange && (
        <Button
          className="absolute top-1/2 right-2 h-6 w-6 -translate-y-1/2 p-0"
          onClick={() => onChange('')}
          size="icon"
          variant="ghost"
        >
          <X className="h-4 w-4" />
        </Button>
      )}
      {showSuggestions && showLocalSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full right-0 left-0 z-50 mt-1 max-h-48 overflow-y-auto rounded-md border border-border bg-background shadow-lg">
          {suggestions.map((suggestion) => (
            <Button
              className="h-auto w-full justify-start px-3 py-2 text-sm"
              key={suggestion.id}
              onClick={() => handleSuggestionClick(suggestion)}
              variant="ghost"
            >
              {suggestion.name}
            </Button>
          ))}
        </div>
      )}
    </section>
  );
});
