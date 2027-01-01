import type { LayoutServerLoadEvent } from './$types.d.ts';
import { editable, loadCms } from '../cms.js';
import { error, redirect } from '@sveltejs/kit';
import { defineBaseMetaTags } from 'svelte-meta-tags';
import { getLocale } from '#locales/main.url.js';

export const prerender = true;

export const load = async (event: LayoutServerLoadEvent) => {
	const locale = getLocale(event.url);

	const { baseMetaTags } = defineBaseMetaTags({
		title: 'Velastack CMS',
		titleTemplate: '%s · Velastack CMS'
	});

	const { cms, notFound, gone, redirectTo } = await loadCms(event, { locale });
	if (redirectTo) redirect(308, redirectTo);
	if (gone) error(410, 'Gone');
	if (notFound) error(404, 'Not found');

	return {
		cms,
		editable,
		baseMetaTags
	};
};
