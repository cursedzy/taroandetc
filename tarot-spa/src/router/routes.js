// Lazy loading components for better performance
const Home = () => import("../views/Home.vue")
const About = () => import("../views/About.vue")
const Readings = () => import("../views/Readings.vue")
const ReadingDetail = () => import("../views/ReadingDetail.vue")
const Courses = () => import("../views/Courses.vue")
const CourseDetail = () => import("../views/CourseDetail.vue")
const Contact = () => import("../views/Contact.vue")
const Blog = () => import("../views/Blog.vue")
const BlogPost = () => import("../views/BlogPost.vue")
const NotFound = () => import("../views/NotFound.vue")

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: {
      title: "Главная",
      description: "Профессиональные расклады Таро и обучение искусству гадания",
    },
  },
  {
    path: "/about",
    name: "About",
    component: About,
    meta: {
      title: "Обо мне",
      description: "Узнайте больше о моем пути в мире Таро",
    },
  },
  {
    path: "/readings",
    name: "Readings",
    component: Readings,
    meta: {
      title: "Расклады",
      description: "Выберите подходящий расклад для ваших вопросов",
    },
  },
  {
    path: "/readings/:id",
    name: "ReadingDetail",
    component: ReadingDetail,
    props: true,
    meta: {
      title: "Детали расклада",
      description: "Подробная информация о раскладе",
    },
  },
  {
    path: "/courses",
    name: "Courses",
    component: Courses,
    meta: {
      title: "Курсы",
      description: "Изучите искусство Таро с профессиональным наставником",
    },
  },
  {
    path: "/courses/:id",
    name: "CourseDetail",
    component: CourseDetail,
    props: true,
    meta: {
      title: "Детали курса",
      description: "Подробная информация о курсе",
    },
  },
  {
    path: "/contact",
    name: "Contact",
    component: Contact,
    meta: {
      title: "Контакты",
      description: "Свяжитесь со мной для консультации",
    },
  },
  {
    path: "/blog",
    name: "Blog",
    component: Blog,
    meta: {
      title: "Блог",
      description: "Статьи и материалы о Таро",
    },
  },
  {
    path: "/blog/:slug",
    name: "BlogPost",
    component: BlogPost,
    props: true,
    meta: {
      title: "Статья",
      description: "Читайте интересные материалы о Таро",
    },
  },
  // Redirect old paths
  {
    path: "/about-me",
    redirect: "/about",
  },
  {
    path: "/tarot-readings",
    redirect: "/readings",
  },
  {
    path: "/tarot-courses",
    redirect: "/courses",
  },
  // 404 page - must be last
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
    meta: {
      title: "Страница не найдена",
    },
  },
]

export default routes
