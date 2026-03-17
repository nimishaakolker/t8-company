'use client';
import { useCallback, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppStore';
import { setPostFilter } from '@/store/slices/uiSlice';
import type { PostFilter, Post, PostType } from '@/types';

export interface FilterOption {
  id:    PostFilter;
  label: string;
  count: number;
}

export function usePosts() {
  const dispatch     = useAppDispatch();
  const posts        = useAppSelector((s) => s.company.posts);
  const activeFilter = useAppSelector((s) => s.ui.activePostFilter);

  const counts = useMemo(() => ({
    all:      posts.length,
    image:    posts.filter((p) => p.type === 'image').length,
    document: posts.filter((p) => p.type === 'document').length,
    article:  posts.filter((p) => p.type === 'article').length,
  }), [posts]);

  const filterOptions: FilterOption[] = [
    { id: 'all',      label: 'All',       count: counts.all      },
    { id: 'image',    label: 'Images',    count: counts.image    },
    { id: 'document', label: 'Documents', count: counts.document },
    { id: 'article',  label: 'Articles',  count: counts.article  },
  ];

  const filtered = useMemo<Post[]>(() =>
    activeFilter === 'all'
      ? posts
      : posts.filter((p) => p.type === (activeFilter as PostType)),
    [posts, activeFilter],
  );

  // Sort by newest first
  const sorted = useMemo(() =>
    [...filtered].sort((a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    ),
    [filtered],
  );

  const onFilterChange = useCallback((f: PostFilter) => dispatch(setPostFilter(f)), [dispatch]);

  return { posts: sorted, activeFilter, filterOptions, onFilterChange };
}
