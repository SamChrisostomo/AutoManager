import React from 'react';
import { Icons } from '../../constants';
import { Input, InputProps } from './input';

interface SearchInputProps extends InputProps {}

export const SearchInput: React.FC<SearchInputProps> = (props) => {
  return (
    <div className="relative w-full md:w-64">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
        <Icons.Search />
      </div>
      <Input
        {...props}
        className={`pl-10 ${props.className || ''}`}
      />
    </div>
  );
};