import "./App.css";
import { useForm, type SubmitHandler } from "react-hook-form";

// const schema = z.object({
//   first_name: z.string(),
//   last_name: z.string(),
//   email: z.string(),
//   contact: z.number(),
// })

const subjectOptions = ["english", "maths", "physics"] as const;
type Subject = (typeof subjectOptions)[number];

type FormFields = {
  first_name: string;
  last_name: string;
  email: string;
  contact: number;
  gender: "male" | "female" | "other";
  subjects: "english" | "maths" | "physics";
  url: string;
  choice: "yes" | "no";
  about: string;
};

function App() {
  const { register, handleSubmit } = useForm<FormFields>();
  const onSubmit: SubmitHandler<FormFields> = (data) => {
    console.log(data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">First Name</label>
          <input
            {...register("first_name")}
            type="text"
            placeholder="Enter First Name"
          />
        </div>
        <div>
          <label htmlFor="">Last Name</label>
          <input
            {...register("last_name")}
            type="text"
            placeholder="Enter Last Name"
          />
        </div>
        <div>
          <label htmlFor="">Enter Email</label>
          <input {...register("email")} type="text" placeholder="Enter Email" />
        </div>
        <div>
          <label htmlFor="">Contact</label>
          <input
            {...register("contact")}
            type="text"
            placeholder="Enter Mobile Number"
          />
        </div>
        <div>
          <label style={{ display: "block" }} aria-required htmlFor="">
            Gender
          </label>
          <label htmlFor="male">Male</label>
          <input {...register("gender")} type="radio" value="male" id="male" />

          <label htmlFor="female">Female</label>
          <input
            {...register("gender")}
            type="radio"
            value="female"
            id="female"
          />

          <label htmlFor="other">Other</label>
          <input
            {...register("gender")}
            type="radio"
            value="other"
            id="other"
          />
        </div>

        <div>
          <label style={{ display: "block" }} htmlFor="">
            Your best subject
          </label>
          <label htmlFor="english">English</label>
          <input
            {...register("subjects")}
            type="checkbox"
            value="english"
            id="english"
          />
          <label htmlFor="maths">Maths</label>
          <input
            {...register("subjects")}
            type="checkbox"
            value={"maths"}
            id="maths"
          />
          <label htmlFor="physics">Physics</label>
          <input
            {...register("subjects")}
            type="checkbox"
            value="physics"
            id="physics"
          />
        </div>

        <div>
          <label htmlFor="">Upload resume</label>
          <input type="file" name="" id="" />
        </div>

        <div>
          <label style={{ display: "block" }} htmlFor="">
            Enter URL
          </label>
          <input {...register("url")} type="text" id="" placeholder="Enter url" />
        </div>

        <div>
          <label style={{ display: "block" }} htmlFor="choice">
            Select your choice
          </label>
          <select id="choice" {...register("choice")}>
            <option value="">-- Select --</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        <div>
          <p>About</p>
          <textarea {...register('about')} placeholder="About your self"></textarea>
        </div>

        <div>
          <button type="reset">Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default App;
