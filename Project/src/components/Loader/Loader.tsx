import styles from "./Loader.module.scss";
import LoaderSvg from "./../../assets/svg/loader.svg";
export const Loader = () => {
  return (
    <div className={styles.loader}>
      <img src={LoaderSvg} alt="лоадер" width={30} height={30} />
    </div>
  );
};
