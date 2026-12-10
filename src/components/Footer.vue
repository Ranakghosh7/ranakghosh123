<template>
  <footer class="site-footer">
    <span>&copy; Ranak Ghosh &middot; University of Rome Tor Vergata</span>
    <a href="#">back to top ↑</a>
  </footer>
</template>

<style scoped>
.site-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin-top: 80px;
  padding: 24px 0;
  border-top: 1px solid var(--c-border);
  font-size: 13px;
  color: var(--c-secondary);
}

.site-footer a {
  color: var(--c-secondary);
  text-decoration: none;
  transition: color 0.2s;
}

.site-footer a:hover {
  color: var(--c-accent);
}
</style>
