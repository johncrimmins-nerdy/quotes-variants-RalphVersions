# Pagination

Renders pagination links to navigate through pages.

Show links for first page, last page and pages next to the current page,
unless current page is up to 3 pages after page 1 or before last page,
in these cases show all pages in between first page and current page plus one
or all pages between last page and current page minus one.


Note, if using pagination on an NSP page, you will have to use a pageParam other than `page` as it conflicts with the page field in the NSP record. 


Prop    | Type | Description
--------|------|--------
totalPages | integer | total number of pages to paginate
currentPage | integer | the number of the currentPage (defaults to 1)
pageParam | string | the word used for displaying page. 

Without `currentPage` prop (defaults `currentPage` to 1)
```jsx
return (
  <div>
    <Pagination
      totalPages={10}
    />
  </div>
)
```

With `currentPage` prop set
```jsx
return (
  <div>
    <Pagination
      totalPages={10}
      currentPage={2}
    />
  </div>
)
```
