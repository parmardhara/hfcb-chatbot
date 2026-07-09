# HFC Bank Infobip Live Chat

This project is a React-based customer support page that embeds an Infobip chatbot for live conversations.

## Configure the chatbot

1. Open `.env` in the project root.
2. Set `REACT_APP_INFOBIP_CHATBOT_URL` to the published URL of your Infobip chatbot page.
3. Optionally update:
	- `REACT_APP_INFOBIP_CHATBOT_TITLE`
	- `REACT_APP_SUPPORT_EMAIL`
4. Restart the development server after changing environment variables.

> Note: the chatbot is embedded inside an `iframe`. If your Infobip deployment blocks embedding with `X-Frame-Options` or CSP rules, use the **Open in new tab** link or publish a chatbot page that allows iframe embedding.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## How it works

- The left panel explains the support experience and shows configuration status.
- The right panel embeds the Infobip chatbot when `REACT_APP_INFOBIP_CHATBOT_URL` is set.
- If the URL is missing, the app shows a setup placeholder instead of a broken frame.

## Deployment notes

- Keep sensitive Infobip API keys out of the front end.
- Prefer using a published chatbot page URL or a secure backend if you later add authenticated chat flows.
- Rebuild the app after environment changes for production deployments.
