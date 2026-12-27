import { access, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const [slug, ...words] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('用法  pnpm new my-first-post "文章标题"');
  process.exit(1);
}

const title = words.join(' ').trim() || slug;
const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
const path = fileURLToPath(new URL('../src/content/blog/' + slug + '.md', import.meta.url));
const source = [
  '---',
  'title: ' + JSON.stringify(title),
  'description: "用一句话介绍这篇文章。"',
  'date: ' + date,
  'tags: []',
  'lang: zh-CN',
  'draft: true',
  '---',
  '',
  '## 问题',
  '',
  '## 方法',
  '',
  '## 观察和思考',
  ''
].join('\n');

try {
  const mdx = path + 'x';
  if (await access(mdx).then(() => true, () => false)) {
    throw Object.assign(new Error(mdx), { code: 'EEXIST' });
  }
  await writeFile(path, source, { flag: 'wx' });
  console.log('已创建草稿', path);
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error('同名文章已存在，请换一个文件名。');
  process.exitCode = 1;
}
