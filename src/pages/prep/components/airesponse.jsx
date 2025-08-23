import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypePrismPlus from 'rehype-prism-plus';
import { Code, Copy, Check } from 'lucide-react';

const CodeBlock = ({ children, className, ...props }) => {
  const [copied, setCopied] = useState(false);
  const codeRef = React.useRef(null);
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : '';
  
   if (language === "c++") language = "cpp";
   
  const copyToClipboard = async () => {
    try {
      const textContent = codeRef.current ? codeRef.current.textContent : '';
      await navigator.clipboard.writeText(textContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!match) {
    return (
      <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm max-[480px]:text-xs font-mono">
        {children}
      </code>
    );
  }

  return (
    <div className="relative group my-4 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden">

      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 border-b border-gray-200">
        <div className="flex items-center gap-2 text-sm max-[480px]:text-xs text-gray-600">
          <Code size={16} className="max-[480px]:w-3 max-[480px]:h-3" />
          <span className="font-medium">{language || 'code'}</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 px-2 py-1 text-xs max-[480px]:text-[10px] bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors"
        >
          {copied ? <Check size={12} className="max-[480px]:w-2.5 max-[480px]:h-2.5"/> : <Copy size={12} className="max-[480px]:w-2.5 max-[480px]:h-2.5"/>}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm max-[480px]:text-xs leading-relaxed">
          <code ref={codeRef} className={className} {...props}>
            {children}
          </code>
        </pre>
      </div>
    </div>
  );
};


const components = {
  // Headings
  h1: ({ children }) => (
    <h1 className="text-3xl max-[480px]:text-2xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-200 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl max-[480px]:text-xl font-semibold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-100">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl max-[480px]:text-lg font-semibold text-gray-900 mt-5 mb-3">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-lg max-[480px]:text-base font-semibold text-gray-900 mt-4 mb-2">
      {children}
    </h4>
  ),
  h5: ({ children }) => (
    <h5 className="text-base max-[480px]:text-sm font-semibold text-gray-900 mt-3 mb-2">
      {children}
    </h5>
  ),
  h6: ({ children }) => (
    <h6 className="text-sm max-[480px]:text-xs font-semibold text-gray-700 mt-3 mb-2 uppercase tracking-wide">
      {children}
    </h6>
  ),

  // Paragraphs
  p: ({ children }) => (
    <p className="text-gray-700 leading-relaxed mb-4 text-base max-[480px]:text-sm">
      {children}
    </p>
  ),

  // Lists
  ul: ({ children }) => (
    <ul className="space-y-1 mb-4 pl-6 list-disc marker:text-gray-400 text-base max-[480px]:text-sm">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="space-y-1 mb-4 pl-6 list-decimal marker:text-gray-400 text-base max-[480px]:text-sm">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-gray-700 leading-relaxed text-base max-[480px]:text-sm">
      {children}
    </li>
  ),

  // Links
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:text-blue-800 underline decoration-blue-200 hover:decoration-blue-400 underline-offset-2 transition-colors text-base max-[480px]:text-sm"
    >
      {children}
    </a>
  ),

  // Blockquotes
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-blue-200 pl-4 py-2 my-4 bg-blue-50 text-gray-700 italic text-base max-[480px]:text-sm">
      {children}
    </blockquote>
  ),

  // Horizontal rule
  hr: () => (
    <hr className="border-0 border-t border-gray-200 my-6" />
  ),

  // Images
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt}
      className="max-w-full h-auto rounded-lg shadow-sm my-4 border border-gray-200"
    />
  ),

  // Tables
  table: ({ children }) => (
    <div className="overflow-x-auto my-4">
      <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg text-sm max-[480px]:text-xs">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-gray-50">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="bg-white divide-y divide-gray-200">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="hover:bg-gray-50">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-3 text-left text-xs max-[480px]:text-[10px] font-semibold text-gray-700 uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-sm max-[480px]:text-xs text-gray-700">
      {children}
    </td>
  ),

  // Code blocks and inline code
  code: CodeBlock,

  // Task lists (from remark-gfm)
  input: ({ type, checked, disabled }) => (
    <input
      type={type}
      checked={checked}
      disabled={disabled}
      className="mr-2 accent-blue-600"
    />
  ),

  // Strong and emphasis
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-900">
      {children}
    </strong>
  ),
  em: ({ children }) => (
    <em className="italic text-gray-700">
      {children}
    </em>
  ),

  // Strikethrough (from remark-gfm)
  del: ({ children }) => (
    <del className="line-through text-gray-500">
      {children}
    </del>
  ),
};


const AIResponsePreview = ({ content }) => {
  return (
    <div className="max-w-none prose prose-gray">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypePrismPlus]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default AIResponsePreview;
